import { useEffect, useState } from 'react'
import { subscribeToVendors, subscribeToVendor, subscribeToMenu } from '../services/vendors.js'

export function useVendors() {
  const [vendors, setVendors] = useState(null)
  const [menus, setMenus] = useState({})
  const [error, setError] = useState(null)
  const [fromCache, setFromCache] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(
    () =>
      subscribeToVendors(
        (data, cached = false) => {
          setVendors(data)
          setFromCache(cached)
        },
        (err) => setError(err.message),
      ),
    [reloadKey],
  )

  useEffect(() => {
    if (!vendors) return

    const stopMenus = vendors.map(({ id }) =>
      subscribeToMenu(
        id,
        (menu) => setMenus((current) => ({ ...current, [id]: menu })),
        (err) => setError(err.message),
      ),
    )
    return () => stopMenus.forEach((stop) => stop())
  }, [vendors])

  function reload() {
    setVendors(null)
    setMenus({})
    setError(null)
    setFromCache(false)
    setReloadKey((key) => key + 1)
  }

  return {
    vendors: vendors?.map((vendor) => ({ ...vendor, menu: menus[vendor.id] ?? [] })) ?? [],
    loading: !error && (vendors === null || vendors.some(({ id }) => !Object.hasOwn(menus, id))),
    error,
    fromCache,
    reload,
  }
}

export function useVendor(vendorId) {
  const [vendor, setVendor] = useState(undefined) // undefined = loading, null = not found
  const [menu, setMenu] = useState([])
  const [error, setError] = useState(null)
  const [fromCache, setFromCache] = useState(false)

  useEffect(() => {
    const stopVendor = subscribeToVendor(
      vendorId,
      (data, cached = false) => {
        setVendor(data)
        setFromCache(cached)
      },
      (err) => setError(err.message),
    )
    const stopMenu = subscribeToMenu(vendorId, setMenu, (err) => setError(err.message))
    return () => {
      stopVendor()
      stopMenu()
    }
  }, [vendorId])

  return { vendor, menu, loading: vendor === undefined && !error, error, fromCache }
}
