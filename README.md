# IREPAIR ELECTRONICS

A Shopify Online Store 2.0 theme for smart device repair. The home page works without creating products or installing a booking app. The quote form uses Shopify’s contact system.

## Install

1. In **Shopify Admin → Online Store → Themes**, choose **Import theme** or **Add theme**, then **Upload ZIP**. Upload `irepair-shopify.zip` intact. To install from GitHub instead, connect the theme repository and select its `main` branch.
2. Open **Customize** or **Edit theme** on the new theme before publishing. Under **Theme settings → Repair shop**, verify the logo, business name, public email, phone, address and hours. The default public email is support@irepairelectronics.com. The optional appointment URL adds links to your own scheduling service. Leave that field empty to offer quotes only.
3. In the homepage editor, check the **Repair hero**, **Devices and repairs**, **How it works** and **Repair questions** sections. Device and service blocks supply both the clickable cards and the options on the quote form. Give each block a unique title. The included photos are AI-generated illustrations. Replace them with your own if desired.
4. Verify the store’s sender email in **Settings → Notifications**. Shopify sends contact form submissions there. Changing the visible email link in the theme does not change the recipient.
5. Open the Shopify theme preview. Submit a test request, confirm delivery and check that the device, model, repair, notes and contact fields arrive. Check the email and booking links on a phone. Publish only after reviewing content, privacy policies and form delivery.

## Quote requests

Customers choose a device or service, describe the issue and add contact details. The form asks for an email address and never requests a device password. The shop reviews each request and follows up to confirm price, timing and service. A request creates no order, charge or reserved appointment. With JavaScript disabled, the quote form appears inline below the service list.

The standalone `irepair-preview.html` is for offline review. Its sample form shows a summary without submitting data. It is separate from the Shopify ZIP.

## Optional catalog

Enable **Show catalog and cart links** in the repair shop settings if you sell products. The theme includes basic product, collection, page, cart and error templates. Test your variants and checkout on Shopify before accepting orders.

## Development

This repository contains Liquid, CSS, JavaScript, JSON and WebP assets. No frontend build is required. With Shopify CLI installed, run `shopify theme check` for validation and `shopify theme dev --store your-store.myshopify.com` for store-backed testing.

To restore the provided Git bundle and publish it to a new private repository from an authenticated GitHub CLI with repository creation access, run these commands in the download folder.

```sh
git clone -b main irepair-shopify.bundle irepair-shopify
cd irepair-shopify
git remote rename origin bundle
gh repo create irepair-shopify --private --source=. --remote=origin --push
```
