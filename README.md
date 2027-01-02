# IREPAIR ELECTRONICS

A Shopify Online Store 2.0 theme for device sales and repairs. The home page links directly to [Reboot](https://shopify-phone-repair-booking.vercel.app/) for repair appointments. The quote form uses Shopify’s contact system.

## Install

1. In **Shopify Admin → Online Store → Themes**, choose **Import theme** or **Add theme**, then **Upload ZIP**. Upload `irepair-shopify.zip` intact. To install from GitHub instead, connect the theme repository and select its `main` branch.
2. Open **Customize** or **Edit theme** on the new theme before publishing. Under **Theme settings → Repair shop**, verify the logo, business name, public email, phone, address and hours. The default public email is support@irepairelectronics.com. Check that **Appointment booking link** is set to https://shopify-phone-repair-booking.vercel.app/ and the accent color is `#ff7100`. If you clear the link, edit the steps in How it works to describe your quote process.
3. In the homepage editor, check the **Repair hero**, **Devices and repairs**, **How it works** and **Repair questions** sections. Device and service blocks supply the clickable cards and the options on the quote form. The homepage Devices menu follows the device blocks. For other pages the default list and photos are in `layout/theme.liquid`. Device cards open shopping links. Keep the Phones block title to use its brand chooser. The booking app manages its own catalog. Give each block a unique title. The home page and brand banners use AI-generated illustrations. Replace them with your own if desired.
4. Verify the store’s sender email in **Settings → Notifications**. Shopify sends contact form submissions there. Changing the visible email link in the theme does not change the recipient.
5. Open the Shopify theme preview. Submit a test request, confirm delivery and check that the device, model, repair, notes and contact fields arrive. Check the email and booking links on a phone. Publish only after reviewing content, privacy policies and form delivery.

## Booking appointments

**Book a repair**, **Start a repair** and **Book an appointment** open Reboot in a new tab. Customers choose their location and device, review a repair, choose a time and enter contact details on the booking site. This also opens the real scheduler in the standalone preview. The theme does not send quote data to Reboot or create Shopify orders for appointments.

## Quote requests

Customers choose a device or service, describe the issue and add contact details. The form asks for an email address and never requests a device password. The shop reviews each request and follows up to confirm price, timing and service. A request creates no order, charge or reserved appointment. With JavaScript disabled, the quote form appears inline below the service list.

For offline review, extract `irepair-preview.zip` and open `index.html`. Keep the five HTML files together. The sample form shows a summary without submitting data. The four model pages work offline. Store links preview the selection without live pricing, inventory or checkout. The offline preview is separate from the Shopify ZIP.

## Selling devices

Go to **Theme settings → Device collections** and select the Shopify collections for each category and phone brand. Publish products to the Online Store channel with their prices, variants, inventory and images. Use a collection containing only the phones for each brand to exclude accessories and repairs.

**Devices → Phones** opens a chooser with Apple, Samsung, Motorola, OnePlus and All phones. The same choices appear on the homepage Phones card. Each brand leads to its own model directory. **All phones** and each directory’s **Shop all** link open the corresponding Shopify collection or product search. The other six categories open directly. The bag icon is visible by default. Customers select a product and variant, add it to the bag and check out through Shopify.

If you leave a collection picker empty, the theme looks for a matching collection handle. The defaults are `phones`, `tablets`, `laptops`, `game-consoles`, `smartwatches`, `desktops`, `drones`, `apple-phones`, `samsung-phones`, `motorola-phones` and `oneplus-phones`. Without a match, the link uses Shopify product search. Search can include related items. Check those results, stock, cart and checkout before publishing.

## Phone model pages

The four `templates/collection.*.json` files use Shopify’s alternate collection views. The menu adds `?view=iphone`, `?view=samsung`, `?view=motorola` or `?view=oneplus` to the store’s all-products collection URL. No separate Shopify Pages or collection assignments are needed for the directories. Keep each template’s brand setting aligned with its filename.

On **Devices → Phones → Samsung**, select a Galaxy series to narrow the list. Desktop customers can switch series from the sidebar. On mobile, tap **Change series** to reopen the choices. Search applies to the selected series. **All series** or **Clear filters** restores all Samsung models. Each series button and its total come from the model group in `snippets/models-samsung.liquid`.

The directory is a reference list. Selecting a model searches Shopify for matching products. Use the model name in product titles and check the search results for related devices and accessories. Listing a model in the directory creates no inventory, price or product. The theme only shows prices on Shopify’s product listings and details.

| Brand | Models | Filter | Data file |
| --- | ---: | --- | --- |
| Apple | 55 | Release year | `snippets/models-iphone.liquid` |
| Samsung | 484 | Galaxy series | `snippets/models-samsung.liquid` |
| Motorola | 407 | Phone series | `snippets/models-motorola.liquid` |
| OnePlus | 94 | Phone series | `snippets/models-oneplus.liquid` |

Each file has batches of up to 50 entries, separated by `~`. Add new models in their series and start a new batch when necessary. For iPhone, each row also includes the year, A-numbers and reference image path, separated by `|`. Test the model name and number searches on a phone after editing. Search and filters use JavaScript. The directory links are available even with JavaScript disabled.

The iPhone names, years, A-numbers and external image links follow [Apple’s model identification guide](https://support.apple.com/en-us/108044). Confirm image permissions before commercial use or disable **Show iPhone reference images** under **Theme settings → Device collections**. The cards remain clickable without images. Using external Apple images can produce a RemoteAsset performance warning in Theme Check.

The other lists draw on [Samsung](https://www.samsung.com/us/smartphones/), [Motorola](https://www.motorola.com/us/en/smartphones), [OnePlus](https://www.oneplus.in/store/phone), [Google Play’s supported devices](https://storage.googleapis.com/play_public/supported_devices.csv), GSMArena and model histories. These are curated snapshots covering current and older phones. Some regional or carrier names refer to the same hardware. Some local aliases and special editions are omitted, as are color and storage combinations and the recalled Galaxy Note7.

## Development

This repository contains Liquid, CSS, JavaScript, JSON and WebP assets. No frontend build is required. With Shopify CLI installed, run `shopify theme check` for validation and `shopify theme dev --store your-store.myshopify.com` for store-backed testing.

To restore the provided Git bundle and publish it to a new private repository from an authenticated GitHub CLI with repository creation access, run these commands in the download folder.

```sh
git clone -b main irepair-shopify.bundle irepair-shopify
cd irepair-shopify
git remote rename origin bundle
gh repo create irepair-shopify --private --source=. --remote=origin --push
```
