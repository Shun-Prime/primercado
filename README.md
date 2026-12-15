# Primercado

[Launch the demo](https://shun-prime.github.io/primercado/)

A multi-vendor marketplace where shoppers can search across goods, cooked meals and rental properties. The portfolio edition includes 38 sample listings and a browser-local cart.

![Primercado](primercado-logo.png)

## Run the demo

Use Node.js 24. No dependencies, API keys or database setup are required.

```sh
node server.mjs
```

Open [localhost:4173](http://127.0.0.1:4173). Run the server from the same directory as the files. Product and seller links use query parameters so the same storefront runs on GitHub Pages.

## Try a shopping session

1. Choose **Electronics**, open an available product and add it to the cart.
2. Open the cart, change the quantity and refresh. The saved quantity should survive the reload.
3. Browse **Houses for rent** and open a photo gallery. Rentals use enquiries instead of cart checkout.
4. Choose **Find vendors** to browse by seller.

## Code guide

| File | Responsibility |
| --- | --- |
| [app.js](app.js) | Search, category filters, product details and seller profiles |
| [market-data.js](market-data.js) | Demo catalogue adapter, cart validation and local persistence |
| [cart.js](cart.js) | Quantity controls and subtotals grouped by currency |
| [delivery.js](delivery.js) | Delivery options and location selection |
| [image-loading.js](image-loading.js) | Image readiness for dynamically rendered listings |

The demo uses sample sellers. It does not place orders, take payments, reserve stock or connect to production accounts. The vendor dashboard and administrator tools are excluded.

[Photo credits](photo-credits.html) · [Location data](location-data.html)
