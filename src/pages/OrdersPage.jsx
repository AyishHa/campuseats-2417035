import { Link } from 'react-router'
import { useMyOrders } from '../hooks/useMyOrders.js'
import OrderStatus from '../components/OrderStatus.jsx'

function OrdersPage() {
  const { orders, loading, error, fromCache } = useMyOrders()

  return (
    <section className="orders-page" aria-labelledby="orders-title">
      <h2 id="orders-title" className="section-title">My orders</h2>
      <p className="muted">Status updates appear here live.</p>
      {fromCache && <p className="cache-note">Saved copy from your last connection.</p>}
      {loading && <p className="muted" role="status">Loading orders…</p>}
      {error && <p className="field-error" role="alert">Could not load orders. {error}</p>}
      {!loading && !error && (orders.length === 0 ? (
        <p className="muted">No orders yet. <Link to="/">Browse vendors</Link></p>
      ) : (
        <ul className="order-list">
          {orders.map((order) => (
            <li key={order.id} className="card">
              <p className="cart-name">{order.vendorName} · pickup {order.pickupTime}</p>
              <p className="muted">{order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</p>
              <p className="muted">
                Placed {order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'}
              </p>
              <p className="price">RM {order.total.toFixed(2)}</p>
              <OrderStatus status={order.status} />
              {order.pending && (
                <p className="pending-note">
                  Waiting to send: it will go automatically when you are online.
                </p>
              )}
            </li>
          ))}
        </ul>
      ))}
    </section>
  )
}

export default OrdersPage
