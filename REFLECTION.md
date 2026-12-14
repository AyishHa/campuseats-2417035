# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
Using plain dom code you need to add file one by one import,routing and connect all files with the correct order and file, while declaratively setup it for you so you can edit file immediately.

2. Why must a component name start with a capital letter?
so that react can differentiate between regular html and section of styling 

3. What does a fragment <>...</> do, and why not just use a <div>?
<> indicate what section we add in the interface for example <div> stand for divison making a differences between other section layout, <h1> means heading usually use for words only.

4. Name one benefit of splitting the UI into small components.
more flexible in styling, testing and fix.

# week 4 reflection
- After finishing and complete the code, one bug that is found is that Vendor card did not return any vendor in json file, instead it return
"${vendor.id}" 
This is then fix by go into useVendors.js files. To check wether the json files is fetched and parsed I added console log so that
I can see the logs on browser console, unexpectedly I was wrong and it works fine, this told me that the data is moving fine. Then check the
VendorCard because the error is message sent by that file. In the code there is actually a human mistake where the code read it not as a insertable value
instead it read it as string because I used ''. to fix this mistake I just need to change it to backticks ``.


# Week 5 reflection


# Week 6 reflection

1. When i click Place order, handlePlaceOrder in CartPage runs and calls placeOrders in orders.js to write the order to firestore using writeBatch, then clearCart clears the cart and navigate goes to /orders. On OrdersPage, useMyOrders calls subscribeToMyOrders which uses onSnapshot to listen live. I never call setOrders myself because onSnapshot already updates the orders state by itself whenever firestore changes.

2. orders is a top level collection so both students and vendors can query it easily without going inside every vendor folder. Each order copies vendorName and item name and price so the order history still shows the exact price and name even if the vendor changes or deletes the menu item later.

3. My personal feature is daily special countdown and the data is stored in `vendors/{vendorId}` using the `dailySpecial` and `specialEndsAt` fields. The line that reads it in DailySpecial.jsx is: `const endsAt = vendor.specialEndsAt?.toMillis?.()`


# Week 7 reflection

1. For the menu rule in firestore.rules:
`allow read: if true;` lets anyone read the menu items.
`allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);` only allows the admin or the vendor who owns that shop to add, edit or delete menu items, and blocks everyone else like students because their uid does not match vendorOwner(vendorId).

2. For users, only that user or admin can read, user can create as student, and only admin can change role. For vendors, anyone can read approved shops, signed in user can apply, and only admin or the shop owner can update. For menu, everyone can read and only admin or the shop owner can write. For orders, student, vendor owner or admin can read, student can create, and only vendor owner can update status or student can update/delete while status is still Received.

3. Hiding the button in React is only for the UI so anyone can still open browser console (F12) and call updateDoc directly to change a menu price. What actually stops it is firestore.rules because Google checks the rules on the server for every request and blocks it with permission-denied.


# Week 8 reflection

1. I added 4 test files using Vitest: validation.test.js checks valid order, missing fields and wrong pickup time; MenuItemCard.test.jsx checks item name, RM price, Add to cart click and disabled Sold out button; ProtectedRoute.test.jsx checks guest redirect to /login and signed in user seeing /orders; and features.test.js checks my daily special countdown for 2h 5m, under 1 min and already ended. These tests catch bugs like broken form checks, sold out item still clickable, or wrong countdown time.

2. To deploy i installed firebase-tools, ran firebase login, firebase init hosting with dist and SPA rewrite yes, and deployed using npm run deploy. My live URL is https://campuseats-2417035.web.app. One problem i hit was firestore.rules had an extra space at the end of the file name so deploy could not find it, and i fixed it by renaming the file to firestore.rules and making sure the rewrite in firebase.json is set so /orders does not 404 on refresh.

3. One thing i would change from Week 5 to 8 is putting plain logic like validateCheckout and formatCountdown into separate js files from the start instead of inside React components. It was harder to test when mixed with component state, and separating them made Vitest testing much easier.
