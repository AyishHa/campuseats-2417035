# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): none
- What I asked for: -
- What I kept, changed or rejected, and why: -
- One thing the AI got wrong and how I fixed it: -

## Week 2

- Tool(s): none
- What I asked for: -
- What I kept, changed or rejected, and why: -
- One thing the AI got wrong and how I fixed it: -

## Week 3

- Tool(s): Claude & Deepseek
- What I asked for: asked claude why interface is not up even TODO is already made, ask Deepseek about solution offered by claude
- What I kept, changed or rejected, and why: The original code is kept, solution offered is added
- One thing the AI got wrong and how I fixed it: App.jsx has a certain issues because claude didn't know what other files does because a snapshot of codes is sent but the solutions is just importing the new files from this week labs

## Week 4

- Tool(s): Codex & Deepseek
- What I asked for: asked Deepseek how to use route, context, useParam, useSearchParam. then asked ChatGPT how does the files work together specifically on all hooks files (custome hooks) and components. How context works together with pages
- What I kept, changed or rejected, and why: The AI fixed with how I handle variable, object, hooks, context. OrdersPage and VendorPage is most written by AI as anything I wrote just the most basic starting code for the files. I reject that AI want to add more files and change the code majorly. I kept almost all components files the same.
- One thing the AI got wrong and how I fixed it: AI suggest about VendorCard linking solution, I copy paste it and got an output but not the desired one, after seaching through useVendors, and VendorCard, turns out I just need to change when typing inserting value for ${value} you must use backtick ``.

## Week 5

- Tool(s): codex
- What I asked for: explain how firebase works and how to code to use firebase because mostly looking at week-5 starter templates
- What I kept, changed or rejected, and why: kept firebase.js template just left me to fill the keys
- One thing the AI got wrong and how I fixed it: -

## Week 6

- Tool(s): codex
- What I asked for: To make the order saved into the firebase
- What I kept, changed or rejected, and why: i kept everything
- One thing the AI got wrong and how I fixed it: when the text of the order is gone, therefore I just fill them back up

## Week 7

- Tool(s): codex
- What I asked for: to make the button works for preparing,
- What I kept, changed or rejected, and why: Kept all the buttons working perfectly, reject a feature AI add themselves and that is to notify the customer.
- One thing the AI got wrong and how I fixed it: The AI makes the button perfectly but the design position is not on the right where I wanted it to be

## Week 8

- Tool(s): Claude
- What I asked for: asked how to configure Vitest with jsdom for React Testing Library, how to test the daily special countdown using fake timers, and how to set up firebase.json for single page app routing.
- What I kept, changed or rejected, and why: kept the test structure for validation, MenuItemCard, ProtectedRoute, and the countdown formatter in features.js, and kept the lazy loading for DashboardPage and AdminPage. Rejected extra test helpers and mocking libraries it suggested because the lab only needs basic Vitest + Testing Library setup.
- One thing the AI got wrong and how I fixed it: the lazy import suggestion didn't remove the old static DashboardPreview import in App.jsx and CheckoutForm was still calling the old validate function instead of validateCheckout, so i cleaned up the duplicate imports, lazy-loaded DashboardPreview too, and updated CheckoutForm to use validateCheckout.

## Week 9

- Tool(s): Antigravity
- What I asked for: help putting the icons into public/icons, fixing manifest.webmanifest and firebase.json error, and adding shortcut for daily special
- What I kept, changed or rejected, and why: kept the manifest icon and firebase.json fix, and the shortcut for today special. did not change sw.js yet
- One thing the AI got wrong and how I fixed it: my orders shortcut didnt show when i long press on phone, turns out iphone safari dont support it so i check in chrome devtools instead

## Week 10

- Tool(s): Antigravity
- What I asked for: help setting up vite-plugin-pwa in vite.config.js, adding runtimeCaching for menu images, filling the offline behaviour table in README, and troubleshooting why the update prompt did not show
- What I kept, changed or rejected, and why: kept the VitePWA config, workbox caching rules, and the README table. i kept my own ReloadPrompt component and tested it myself with npm run preview
- One thing the AI got wrong and how I fixed it: when the update prompt didnt show it suggested clearing site data and unregistering the worker, but the real problem was i forgot to save Footer.jsx before running npm run build again, once i saved and rebuilt it popped up

## Week 11

- Tool(s): Antigravity
- What I asked for: help adding offline support to RegisterPage, orders.js, useMyOrders, CartPage, OrdersPage, MenuManager, and the daily special countdown showing may have changed when fromCache
- What I kept, changed or rejected, and why: kept the offline banner, pending note, cache note, and offline test in OfflineBanner.test.jsx. left LoginPage as it was for now
- One thing the AI got wrong and how I fixed it: the reload button on the update prompt stopped working because clientsClaim was missing in vite.config.js, so it added clientsClaim true and updated handleReload in ReloadPrompt.jsx
