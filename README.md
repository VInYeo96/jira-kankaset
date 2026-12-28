# Jira Kankaset Co., Ltd.

Open [index.html](index.html) in Google Chrome. The Thai storefront works offline. To make a single HTML file for review, run the following command in the project folder.

```sh
python3 build.py ../Samples/jira-kankaset.html
```

With no argument, the script writes to `dist/jira-kankaset.html`. It uses the Python standard library.

## What the customer can do

Customers can search the catalogue, filter by category, sort by price and select quantities. The cart estimates retail totals from the example prices. Wholesale customers can request a price for their quantities. The site stores product IDs, quantities and the retail or wholesale selection in the browser when local storage is available.

The enquiry screen prepares a Thai message. Customers can copy it or open their email app to review and send it. The site has no order service, payment processing or live stock data. Telephone, email and Google Maps links use external apps. The map searches for the supplied street address.

## Before publication

The business details and the overall range of ฿100 to ฿100,000 come from the brief. Confirm the Thai spelling of "จิรา การเกษตร", the proposed logo, the actual products and their prices with the shop. The [photographs](Photography.md) illustrate sample equipment.

## Editing

- [index.html](index.html) contains the home page, address, navigation and contact links.
- [assets/catalog.js](assets/catalog.js) contains six categories and twelve example products. The first product in each category supplies its tile image.
- [assets/store.js](assets/store.js) controls the rotating photos, featured selection, filters and enquiry flow. Update contact details here and in the HTML.
- [assets/store.css](assets/store.css) contains the responsive layouts. The [font folder](assets/fonts/) includes the licences for DM Sans, Noto Sans Thai and Kanit.
- Keep [index.html](index.html) and [assets](assets/) together for static hosting. Rebuild the single file after making changes.
