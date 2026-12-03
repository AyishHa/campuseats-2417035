import { collection, doc, getDoc, onSnapshot, query, where, serverTimestamp, writeBatch,  updateDoc, deleteDoc }from 'firebase/firestore'
import { db } from '../firebase.js'

export const STATUSES = ['Received', 'Preparing', 'Ready', 'Collected']

export function subscribeToVendorOrders(ownerUid, onData, onError) {
    const q = query(collection(db, 'orders'), where('vendorOwnerUid', '==', ownerUid))
    return onSnapshot(q, (s) => onData(s.docs.map((d) => ({ id: d.id, ...d.data() }))), onError)
}

export const updateOrderStatus = (orderId, status) => updateDoc(doc(db, 'orders', orderId), { status })

// One order per vendor in the cart, all in a single batch.
export async function placeOrders(user, cart, details) {
    let legacyVendors = []
    if (cart.some(({ item }) => !item.vendorId || !item.vendorName)) {
        const response = await fetch('/api/vendors.json')
        if (response.ok) legacyVendors = await response.json()
    }

    const byVendor = new Map()
    for (const line of cart) {
        const { item } = line
        let { vendorId, vendorName } = item
        if (!vendorId || !vendorName) {
            const matches = legacyVendors.filter((vendor) => (
                (!vendorId || vendor.id === vendorId) &&
                (!vendorName || vendor.name === vendorName) &&
                vendor.menu.some((entry) => entry.id === item.id)
            ))
            if (matches.length !== 1) {
                throw new Error(`Remove ${item.name} from your cart and add it again from the vendor menu.`)
            }
            const [vendor] = matches
            vendorId = vendor.id
            vendorName = vendor.name
        }
        const lines = byVendor.get(vendorId) ?? []
        lines.push({ ...line, item: { ...item, vendorName } })
        byVendor.set(vendorId, lines)
    }

    const batch = writeBatch(db)
    await Promise.all(Array.from(byVendor, async ([vendorId, lines]) => {
        const vendor = await getDoc(doc(db, 'vendors', vendorId))
        const vendorOwnerUid = vendor.data()?.ownerUid
        if (!vendorOwnerUid) throw new Error(`Vendor ${lines[0].item.vendorName} is unavailable.`)

        const ref = doc(collection(db, 'orders')) // new document, auto id
        batch.set(ref, {
            studentUid: user.uid,
            studentName: details.name,
            mahallah: details.mahallah,
            pickupTime: details.pickupTime,
            vendorId,
            vendorOwnerUid,
            vendorName: lines[0].item.vendorName,
            items: lines.map(({ item, qty }) => ({ itemId: item.id, name: item.name, price:item.price, qty })),
            total: lines.reduce((sum, { item, qty }) => sum + item.price * qty, 0),
            status: 'Received',
            createdAt: serverTimestamp(),
        })
    }))
    await batch.commit()
}


export function subscribeToMyOrders(uid, onData, onError) {
 // TODO 3: const q = query(collection(db, 'orders'), where(...)) only this student's orders
 // Hint: the field is 'studentUid' and it must equal uid.
    const q = query(collection(db, 'orders'), where('studentUid', '==', uid))
    return onSnapshot(
    q,
    (snapshot) => {
        const orders = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
        // newest first; sorted here because where() + orderBy() on another field needsan index
        orders.sort((a, b) => (b.createdAt?.toMillis?.() ?? Date.now()) - (a.createdAt?.toMillis?.() ?? Date.now()))
        onData(orders)
        },
    onError,
    )
}

// Update: change ONE field. The other fields of the order stay as they are
export function changePickupTime(orderId, pickupTime) {
    return updateDoc(doc(db, 'orders', orderId), { pickupTime })
}


// Delete: remove the whole document.
export function cancelOrder(orderId) {
    return deleteDoc(doc(db, 'orders', orderId))
}
