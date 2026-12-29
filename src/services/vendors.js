import { collection, doc, onSnapshot, query, where, addDoc, setDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.js'

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }))

// Every subscribe function returns an unsubscribe function for useEffect cleanup.
export function subscribeToVendors(onData, onError) {
    const q = query(collection(db, 'vendors'), where('approved', '==', true))
    return onSnapshot(q, { includeMetadataChanges: true }, (s) => onData(list(s), s.metadata.fromCache), onError)
}

export function subscribeToMyVendor(uid, onData, onError) {
    const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
    return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError)
}

export function subscribeToPendingVendors(onData, onError) {
    const q = query(collection(db, 'vendors'), where('approved', '==', false))
    return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function applyAsVendor(user, { name, location, openHours }) {
    return addDoc(collection(db, 'vendors'), {
    name, location, openHours, isOpen: false,
    approved: false, ownerUid: user.uid, createdAt: serverTimestamp(),
    })
}


// Approve the stall AND make its owner a vendor: both or neither.
export async function approveVendor(vendor) {
    const batch = writeBatch(db)
        batch.update(doc(db, 'vendors', vendor.id), { approved: true })
        batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
        await batch.commit()
}


export const setVendorOpen = (vendorId, isOpen) => updateDoc(doc(db, 'vendors', vendorId), { isOpen })
export const setDailySpecial = (vendorId, itemId, endsAt) =>
    updateDoc(doc(db, 'vendors', vendorId), {
        dailySpecial: itemId ? { itemId } : null,
        specialEndsAt: endsAt,
    })

export async function addMenuItem(vendorId, item) {
    const ref = doc(collection(db, 'vendors', vendorId, 'menu'))
    await setDoc(ref, { ...item, photoUrl: item.photoUrl || null, available: true })
}


export const setItemAvailable = (vendorId, itemId, available) =>
    updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })


export const deleteMenuItem = (vendorId, itemId) => deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))


export function subscribeToVendor(vendorId, onData, onError) {
    return onSnapshot(
    doc(db, 'vendors', vendorId),
    { includeMetadataChanges: true },
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null, snap.metadata.fromCache),
    onError,
    )
}

// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError) {
    return onSnapshot(
        collection(db, 'vendors', vendorId, 'menu'),
        (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
        onError
    )
}



// Seed the starter catalogue and make it visible in the approved vendor query.
export async function seedDemoData(vendors) {
    const batch = writeBatch(db)
    for (const { menu, id, ...vendor } of vendors) {
        batch.set(doc(db, 'vendors', id), { ...vendor, approved: true }, { merge: true })
        for (const { id: itemId, ...item } of menu) {
            batch.set(doc(db, 'vendors', id, 'menu', itemId), item, { merge: true })
        }
    }
    await batch.commit()
}
