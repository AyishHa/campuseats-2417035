import { useState } from 'react'
import { setDailySpecial } from '../services/vendors.js'

function localDateTime(date) {
    if (!date) return ''
    return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}

function isFuture(date) {
    return date.getTime() > Date.now()
}

export default function DailySpecialEditor({ vendor, menu, preview = false }) {
    const [itemId, setItemId] = useState(vendor.dailySpecial?.itemId ?? '')
    const [endsAt, setEndsAt] = useState(() => localDateTime(vendor.specialEndsAt?.toDate?.()))
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const available = menu.filter((item) => item.available)

    async function save(selectedId, end) {
        setSaving(true)
        setError('')
        setMessage('')
        try {
            await setDailySpecial(vendor.id, selectedId, end)
            if (!selectedId) {
                setItemId('')
                setEndsAt('')
            }
            setMessage(selectedId ? 'Daily special saved.' : 'Daily special cleared.')
        } catch (err) {
            setError(err.message)
        } finally {
            setSaving(false)
        }
    }

    function handleSubmit(event) {
        event.preventDefault()
        const end = new Date(endsAt)
        if (!available.some((item) => item.id === itemId) || !isFuture(end)) {
            setMessage('')
            setError('Choose an available item and a future end time.')
            return
        }
        void save(itemId, end)
    }

    return (
        <form className="card form daily-special-editor" onSubmit={handleSubmit}>
            <h3>Daily special</h3>
            <label htmlFor="special-item">Menu item · 20% off</label>
            <select id="special-item" disabled={preview} value={itemId} onChange={(event) => setItemId(event.target.value)} required>
                <option value="">Choose an available item</option>
                {available.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
            <label htmlFor="special-end">Ends at (local time)</label>
            <input id="special-end" disabled={preview} type="datetime-local" value={endsAt}
                onChange={(event) => setEndsAt(event.target.value)} required />
            <div className="dashboard-actions">
                <button className="btn" disabled={preview || saving || !available.length}>Save special</button>
                {vendor.dailySpecial && (
                    <button className="btn" type="button" disabled={preview || saving} onClick={() => save(null, null)}>
                        Clear special
                    </button>
                )}
            </div>
            {error && <p className="field-error" role="alert">{error}</p>}
            {message && <p role="status">{message}</p>}
        </form>
    )
}
