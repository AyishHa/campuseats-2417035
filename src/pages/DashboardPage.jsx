import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMyVendor, subscribeToMenu, setVendorOpen } from '../services/vendors.js'
import VendorOrders, { VendorOrderList } from '../components/VendorOrder.jsx'
import MenuManager from '../components/MenuManager.jsx'
import DailySpecialEditor from '../components/DailySpecialEditor.jsx'

function VendorDashboard({ vendor, ownerUid }) {
    const { data: menu, loading, error } = useSubscription(subscribeToMenu, [vendor.id], [])
    const [openError, setOpenError] = useState('')

    async function changeOpen(isOpen) {
        setOpenError('')
        try {
            await setVendorOpen(vendor.id, isOpen)
        } catch (err) {
            setOpenError(err.message)
        }
    }

    return (
        <DashboardLayout vendor={vendor} onOpenChange={changeOpen}>
            {openError && <p className="field-error" role="alert">{openError}</p>}
            <VendorOrders ownerUid={ownerUid} />
            {error && <p className="field-error" role="alert">Could not load the menu. {error}</p>}
            {loading && <p className="muted" role="status">Loading the menu…</p>}
            {!loading && !error && (
                <>
                    <MenuManager vendorId={vendor.id} menu={menu} />
                    <DailySpecialEditor vendor={vendor} menu={menu} />
                </>
            )}
        </DashboardLayout>
    )
}

function DashboardLayout({ vendor, children, onOpenChange }) {
    return (
        <section className="vendor-dashboard">
            <div className="dashboard-heading">
                <h2 className="section-title">{vendor.name} dashboard</h2>
                <label><input type="checkbox" checked={Boolean(vendor.isOpen)} disabled={!onOpenChange}
                    onChange={(event) => onOpenChange(event.target.checked)} /> Open now</label>
            </div>
            {children}
        </section>
    )
}

const previewVendor = { name: 'Kedai Siti', isOpen: true }
const previewMenu = [{ id: 'nasi-kerabu', name: 'Nasi Kerabu', price: 8.5, available: true }]
const previewOrders = [{
    id: 'sample-order',
    studentName: 'Umar Student',
    pickupTime: '13:00',
    status: 'Received',
    items: [{ name: 'Nasi Kerabu', qty: 1 }],
}]

export function DashboardPreview() {
    return (
        <DashboardLayout vendor={previewVendor}>
            <p className="muted">Dashboard preview · sample data</p>
            <VendorOrderList orders={previewOrders} />
            <MenuManager menu={previewMenu} preview />
            <DailySpecialEditor vendor={previewVendor} menu={previewMenu} preview />
        </DashboardLayout>
    )
}

export default function DashboardPage() {
    const { user } = useAuth()
    const { data: vendor, loading, error } = useSubscription(subscribeToMyVendor, [user?.uid])

    if (loading) return <p className="muted" role="status">Loading dashboard…</p>
    if (error) return <p className="field-error" role="alert">Could not load the dashboard. {error}</p>
    if (!vendor) return <p className="muted">You do not own a shop yet. <Link to="/become-vendor">Apply</Link>.</p>

    return <VendorDashboard key={vendor.id} vendor={vendor} ownerUid={user.uid} />
}
