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
    const { vendor, menu, loading, error } = useVendor(id)
    const { addToCart } = useCart()

    if (loading) return <Loading />
    if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>

    // Each cart line must know its vendor, so orders can be split per vendor.
    const items = menu.map((item) => ({
        ...item,
        vendorId: vendor.id,
        vendorName: vendor.name,
        vendorOwnerUid: vendor.ownerUid ?? null,
    }))

    return (
        <section>
            <p><Link to="/">← All vendors</Link></p>
            <h2 className="section-title">{vendor.name}</h2>
            <p className="muted">{vendor.location} · {vendor.openHours}</p>
            <DailySpecial vendor={{ ...vendor, menu: items }} onAdd={addToCart} />
        </section>
    )
}
export default VendorPage
