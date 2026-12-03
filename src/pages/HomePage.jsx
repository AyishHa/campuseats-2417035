import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import VendorCard from "../components/VendorCard"
import DailySpecial from '../components/DailySpecial.jsx'
import { useVendors } from "../hooks/useVendors"
import { Loading, ErrorMessage } from '../components/Status.jsx'

function HomePage(){
    const { role } = useAuth()
    const { vendors, loading, error, reload } = useVendors()

    if (loading) return <Loading />
    if (error) return <ErrorMessage message={error} onRetry={reload} />

return (
    <section>
        <DailySpecial vendors={vendors} />
        <h2 className="section-title">Choose a vendor</h2>
        {vendors.length === 0 && (
            <p className="muted">
                No approved vendors are listed yet.
                {import.meta.env.DEV && role === 'admin' && <> <Link to="/seed">Load demo vendors</Link>.</>}
            </p>
        )}
            <div className="vendor-grid">
                {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
            ))}
        </div>
    </section>
  )
}
export default HomePage
