import { useState } from 'react'
import { addMenuItem, setItemAvailable, deleteMenuItem } from '../services/vendors.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

const EMPTY = { name: '', description: '', price: '', category: '' }

async function readMenuPhoto(file) {
    if (!file?.size) return ''
    if (file.size >= 2_000_000) throw new Error('Choose a photo under 2 MB.')

    const bitmap = await createImageBitmap(file)
    try {
        const scale = Math.min(1, 640 / Math.max(bitmap.width, bitmap.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(bitmap.width * scale))
        canvas.height = Math.max(1, Math.round(bitmap.height * scale))
        canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
        return canvas.toDataURL('image/jpeg', 0.8)
    } finally {
        bitmap.close()
    }
}

export default function MenuManager({ vendorId, menu, preview = false }) {
    const [values, setValues] = useState(EMPTY)
    const [error, setError] = useState('')
    const [note, setNote] = useState('')
    const [saving, setSaving] = useState(false)
    const online = useOnlineStatus()

    function handleChange(event) {
        const { name, value } = event.target
        setValues((previous) => ({ ...previous, [name]: value }))
    }

    async function changeItem(action) {
        setError('')
        try {
            await action()
        } catch (err) {
            setError(err.message)
        }
    }

    async function handleAdd(event) {
        event.preventDefault()
        const form = event.currentTarget
        const file = new FormData(form).get('photo')
        const name = values.name.trim()
        const price = Number(values.price)
        if (!name || !Number.isFinite(price) || price <= 0) {
            setError('Name and a price above 0 are required.')
            return
        }

        setError('')
        setNote('')
        if (!online) {
            try {
                const photoUrl = await readMenuPhoto(file)
                addMenuItem(vendorId, { ...values, name, price, photoUrl }).catch((err) => console.error('Not sent:', err))
                setValues(EMPTY)
                form.reset()
                setNote('Saved on this device. It will sync when you are back online.')
            } catch (err) {
                setError(err.message)
            }
            return
        }

        setSaving(true)
        try {
            await changeItem(async () => {
                const photoUrl = await readMenuPhoto(file)
                await addMenuItem(vendorId, { ...values, name, price, photoUrl })
                setValues(EMPTY)
                form.reset()
            })
        } finally {
            setSaving(false)
        }
    }

    return (
        <>
            <div className="dash-grid">
                <div className="card">
                    <h3>Menu</h3>
                    {menu.length === 0 && <p className="muted">No menu items yet.</p>}
                    <ul className="cart-list">
                        {menu.map((item) => (
                            <li key={item.id} className="cart-line dashboard-row">
                                <div>
                                    <p className="cart-name">{item.name}</p>
                                    <p className="muted">RM {Number(item.price).toFixed(2)}</p>
                                </div>
                                <label><input type="checkbox" checked={Boolean(item.available)} disabled={preview}
                                    onChange={(event) => {
                                        const available = event.target.checked
                                        void changeItem(() => setItemAvailable(vendorId, item.id, available))
                                    }} /> Available</label>
                                <button type="button" className="link danger" disabled={preview}
                                    onClick={() => changeItem(() => deleteMenuItem(vendorId, item.id))}>Delete</button>
                            </li>
                        ))}
                    </ul>
                </div>
                <form className="card form" onSubmit={handleAdd}>
                    <h3>Add an item</h3>
                    <label htmlFor="menu-name">Name</label>
                    <input id="menu-name" name="name" disabled={preview} value={values.name} onChange={handleChange} required />
                    <label htmlFor="menu-description">Description</label>
                    <input id="menu-description" name="description" disabled={preview} value={values.description} onChange={handleChange} />
                    <label htmlFor="menu-price">Price (RM)</label>
                    <input id="menu-price" name="price" disabled={preview} type="number" min="0.01" step="0.01"
                        value={values.price} onChange={handleChange} required />
                    <label htmlFor="menu-category">Category</label>
                    <input id="menu-category" name="category" disabled={preview} value={values.category} onChange={handleChange} />
                    <label htmlFor="menu-photo">Photo (optional, under 2 MB)</label>
                    <input id="menu-photo" name="photo" disabled={preview} type="file" accept="image/*" />
                    {note && <p className="pending-note" role="status">{note}</p>}
                    <button type="submit" className="btn" disabled={preview || saving}>Add item</button>
                </form>
            </div>
            {error && <p className="field-error" role="alert">{error}</p>}
        </>
    )
}
