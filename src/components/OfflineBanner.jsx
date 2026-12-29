import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
// Lab 11 B2: tell the user what still works when the signal drops.
function OfflineBanner() {
const online = useOnlineStatus()
// TODO 2: when online, show nothing
if (online) return null
return (
<p className="offline-banner" role="status">
You are offline. Menus and orders are from your last visit. New orders are
saved on this phone and sent when you reconnect.
</p>
)
}
export default OfflineBanner