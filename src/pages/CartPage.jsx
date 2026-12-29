import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

function CartPage() {
    const { cart, total, changeQty, removeFromCart, clearCart } = useCart()
    const { user } = useAuth()
    const online = useOnlineStatus()
    const [error, setError] = useState('')
    const navigate = useNavigate()

    async function handlePlaceOrder(details) {
        setError('')
        // Offline: do not wait. Firestore keeps the order on the phone, sends it later.
        if (!online) {
            placeOrders(user, cart, details).catch((err) => console.error('Not sent:', err))
            clearCart()
            navigate('/orders')
            return
        }
        try {
            await placeOrders(user, cart, details)
            clearCart()
            navigate('/orders')
        } catch (err) {
            setError(`Could not place the order: ${err.message}`)
        }
    }

    if (cart.length === 0) {
        return <p className="muted">Your cart is empty. Pick something from a menufirst.</p>
    }

    return (
        <div className="cart-layout">
            <div className="card">
                <ul className="cart-list">
                    {cart.map((line) => (<CartItem key={line.item.id} line={line} onChangeQty={changeQty} onRemove={removeFromCart} />))}
                </ul>
                <p className="cart-total">Total: RM {total.toFixed(2)}</p>
            </div>
            <CheckoutForm onPlaceOrder={handlePlaceOrder} />
            {error && <p className="field-error" role="alert">{error}</p>}
        </div>
    )
}
export default CartPage
