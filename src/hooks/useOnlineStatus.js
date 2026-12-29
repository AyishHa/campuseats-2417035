import { useSyncExternalStore } from 'react'
// navigator.onLine lives outside React, so we use useSyncExternalStore:
// subscribe to the online/offline events, then read the current value.
function subscribe(callback) {
window.addEventListener('online', callback)
window.addEventListener('offline', callback)
return () => {
window.removeEventListener('online', callback)
window.removeEventListener('offline', callback)
}
}
export function useOnlineStatus() {
return useSyncExternalStore(subscribe, () => navigator.onLine, () => navigator.onLine)
}