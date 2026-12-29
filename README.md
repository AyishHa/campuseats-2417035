## Campuseats - Section 02 - 2417035

Project Console: https://console.firebase.google.com/project/campuseats-2417035/overview
Hosting URL: https://campuseats-2417035.web.app

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Vendors Partners

1. 2410097
2. 2415845

## Offline behaviour

| Request                        | Handled by         | Strategy     | Why                                                                     |
| ------------------------------ | ------------------ | ------------ | ----------------------------------------------------------------------- |
| App shell (HTML, JS, CSS)      | Precache           | Precache     | Opens instantly, offline                                                |
| Page URLs (`/`, `/vendor/:id`) | `navigateFallback` | `index.html` | So React Router can still open routes when offline                      |
| `/__/auth/` (Google sign-in)   | Denylist           | Network only | Sign-in needs Firebase online and should not be cached                  |
| Menu photos (links)            | `menu-images`      | `CacheFirst` | Photos rarely change and caching saves mobile data                      |
| Firestore and Auth             | Not the worker     | (Week 11)    | Live data and login are handled by Firebase SDK, not the service worker |

## Offline checklist

- [ ] Visit home and one vendor online, go offline, reload: menus show
- [ ] Place an order offline: the cart empties and "Waiting to send" shows
- [ ] Reconnect: the label disappears and the order is in the Firestore console
- [ ] Offline, Log in and Register are disabled with a message
- [ ] Vendor adds a menu item offline: it syncs when back online
