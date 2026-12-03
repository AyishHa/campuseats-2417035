import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

export default function RoleRoute({ roles }) {
    const { user, role, loading, profileError } = useAuth()
    const { pathname, search, hash } = useLocation()

    if (loading) return <p className="muted" role="status">Loading your account…</p>
    if (!user) return <Navigate to="/login" replace state={{ from: pathname + search + hash }} />
    if (profileError) return <p className="field-error" role="alert">Could not load your account role. {profileError}</p>
    if (!roles.includes(role)) return <p>This page is for {roles.join(' or ')} accounts.</p>

    return <Outlet />
}
