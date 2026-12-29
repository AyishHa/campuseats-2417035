import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendors.js'
import DailySpecial from '../components/DailySpecial.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useCart } from '../hooks/useCart.js'

function VendorPage() {
    const { id } = useParams()
    return <VendorMenu key={id} id={id} />
}

function VendorMenu({ id }) {
    const { vendor, menu, loading, error, fromCache } = useVendor(id)
    const { addToCart } = useCart()

    // Keep item object references stable across cart updates so memo(MenuItemCard) skips re-rendering unchanged items.
    const vendorWithItems = useMemo(() => {
        if (!vendor) return null
        const items = menu.map((item) => ({
            ...item,
            vendorId: vendor.id,
            vendorName: vendor.name,
            vendorOwnerUid: vendor.ownerUid ?? null,
        }))
        return { ...vendor, menu: items }
    }, [menu, vendor])

    if (loading) return <Loading />
    if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    if (!vendorWithItems) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>

    return (
        <section>
            <p><Link to="/">← All vendors</Link></p>
            <h2 className="section-title">{vendorWithItems.name}</h2>
            <p className="muted">{vendorWithItems.location} · {vendorWithItems.openHours}</p>
            <DailySpecial vendor={vendorWithItems} onAdd={addToCart} fromCache={fromCache} />
        </section>
    )
}
export default VendorPage
