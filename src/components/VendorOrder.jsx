import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToVendorOrders, updateOrderStatus, STATUSES } from '../services/orders.js'


function VendorOrders({ ownerUid }) {
    const { data: orders, loading, error } = useSubscription(subscribeToVendorOrders, [ownerUid], [])
    const [updateError, setUpdateError] = useState('')
    async function advanceOrder(id, status) {
        setUpdateError('')
        try {
            await updateOrderStatus(id, status)
        } catch (err) {
            setUpdateError(err.message)
        }
    }

    return <VendorOrderList orders={orders} loading={loading} error={error || updateError} onAdvance={advanceOrder} />
}

export function VendorOrderList({ orders, loading, error, onAdvance }) {
    const active = orders.filter((order) => order.status !== 'Collected')
    return (
        <div className="card">
            <h3>Incoming orders ({active.length})</h3>
            {loading && <p className="muted">Loading orders…</p>}
            {error && <p className="field-error" role="alert">{error}</p>}
            <ul className="cart-list">
                {active.map((order) => {
                    const statusIndex = STATUSES.indexOf(order.status)
                    const next = statusIndex >= 0 ? STATUSES[statusIndex + 1] : undefined
                    return (
                        <li key={order.id} className="cart-line dashboard-row">
                            <div>
                                <p className="cart-name">{order.studentName} · {order.pickupTime}</p>
                                <p className="muted">{order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</p>
                            </div>
                            <p className="tag">{order.status}</p>
                            {next && (
                                <button className="btn btn-small" disabled={!onAdvance} onClick={() => onAdvance(order.id, next)}>
                                    Mark {next}
                                </button>
                            )}
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}
export default VendorOrders
