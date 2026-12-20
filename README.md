# Sweet Gourmet Shop — Storefront Content Guide

This guide explains how to update the Sweet Gourmet storefront using Sanity Studio. It is written for store staff who may not work with code.

## 1. Sanity Studio

Sanity Studio is where you create and edit products, categories, brands, banners, deal countdowns, and blog content.

- Open the live site followed by `/studio`, for example `https://your-store-domain.com/studio`.
- Studio access requires a Sanity account with permission for this project.
- Product and other content changes must be **published** before customers can see them.

## 2. First-time setup

If you are using the live site, ask the site owner to provide:

1. The website address.
2. A Sanity account invited to the correct project.

For local development, the Studio is part of the Next.js website:

1. Install the project dependencies with `pnpm install`.
2. Ask the developer or project owner to configure the required environment variables in `.env.local`.
3. Start the website with `pnpm dev`.
4. Open `http://localhost:3000/studio`.

The Sanity configuration uses `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`. `NEXT_PUBLIC_SANITY_API_VERSION` is optional. The server-side `SANITY_API_TOKEN` must remain private and must never be committed or shared.

## 3. Sanity Studio basics

1. Sign in to Studio.
2. Select a document type from the left-hand navigation. Categories and the Deal Countdown have dedicated navigation entries; other document types are also available there.
3. Choose **Create** or open an existing document.
4. Fill in the fields. Fields marked as required must be completed before publishing.
5. Upload or select images where needed. Some images support a hotspot, which lets you choose the important part of the image for cropping.
6. Select **Publish** when the content is ready. Until it is published, a draft is not the live version customers see.

References connect documents together. For example, a product points to a category and can point to a brand. Create and publish the category or brand first so it is available in the product reference picker.

Studio also includes Sanity's Vision query tool and a Presentation tool. Presentation/preview behavior can depend on the site's preview configuration; publishing and checking the live page is the reliable final check.

> The fields available in Studio are defined by the project schema. If you need a field that is not shown, ask a developer to add it; new fields cannot be created from the Studio interface.

## 4. Add or update a product

Products are created and managed in Sanity Studio.

### Create a product

1. In Studio, open **Product** and choose **Create**.
2. Enter the required **Name**. This is the name shown to shoppers.
3. Create the **Slug** from the name. The slug is used in the product page URL. Avoid changing a published slug unless you intend to change the URL.
4. Enter **Price** and **Discount**. Discount is required; enter `0` when the product has no discount.
5. Add product images. Use clear, accurate photos and check the image hotspot/crop.
6. Add a short description for product cards and a detailed description for the product page, if needed.
7. Add one or more **Categories** using the reference picker. You can select multiple categories.
8. Select a **Brand** if the product belongs to one.
9. Enter **Stock** if you track inventory. A stock value of `0` means none is available; leaving this optional field empty is not the same as entering zero.
10. Set **Product Type** to the best match: Chocolate, Candy, Snacks, or Other Treats.
11. Optionally add a **Collection**, set the product as **Featured**, or choose a product status such as New, Hot, or Sale.
12. Optionally fill in **Additional Information** as label/value rows, such as ingredients, size, or storage instructions. These rows appear on the product page when provided.
13. Review the content and select **Publish**.
14. Open the product page on the storefront and confirm the name, price, images, category, stock, and details look right.

The product schema also includes rating and review summary fields that are maintained by the application. Do not try to use those fields to manually create customer reviews.

### Update or remove a product

1. Find the product in Studio and open it.
2. Make the change and publish it.
3. Check the storefront after publishing.

If an item should no longer be sold, consider setting its stock to zero or unpublishing it rather than deleting it. Deleting a product can make historic order records harder to understand. Check with the store owner before permanently deleting products.

## 5. Add a category

1. Open **Categories** in Studio and choose **Create**.
2. Enter the category **Title** and create its **Slug**.
3. Optionally add a description, range, and image.
4. Set **Featured** if the category should be highlighted on the storefront.
5. Select **Publish**.
6. Open a product and add the category through the product's category reference field.

Publishing a category alone does not automatically assign products to it. Products must reference the category.

## 6. Add a brand

1. Open **Brand** in Studio and choose **Create**.
2. Enter the brand **Title** and create its **Slug**.
3. Optionally add a description and image.
4. Select **Publish**.
5. Open each relevant product and select this brand in its **Brand** reference field.

## 7. Banners and the deal countdown

### Banners

Open **Banner** in Studio to create or edit a banner. Its fields include a title, description, badge, discount amount, and image. Publish the banner when it is ready. These are banner content fields; they do not themselves create a product discount or change product prices.

### Deal Countdown

Open **Deal Countdown** in Studio to edit the single countdown configuration. Set its required end date and time, then publish. This is a shared countdown setting, not a separate countdown for each product. Use a future date and time if the countdown should still be active.

## 8. Blogs and other Sanity document types

### Blog articles

1. Create or select an **Author** and **Blog Category** first if the article needs them.
2. Open **Blog** and choose **Create**.
3. Enter the article title and slug, select an author/category, and add the main image and publish date.
4. Use the body editor for paragraphs, headings, quotes, lists, emphasis, links, and images.
5. Turn on **Latest Blog** if the article should be highlighted as a latest post.
6. Publish and check the blog page.

### Other document types

Studio also contains document types for:

- **Blog Category** and **Author** — organize and credit blog articles.
- **Review** — customer-submitted product review data.
- **Contact Message** — customer contact form submissions.
- **Subscription** — newsletter subscription records.
- **Sent Notification** — notification history.
- **User Access Request** — account access or membership requests.
- **User** and **Address** — customer profile and saved address information.
- **Order** — order records.

Some of these documents are created and updated by the website. User, address, order, and payment-related records contain sensitive or operational data. Avoid changing their IDs, payment references, or system-maintained fields in Studio. Use the appropriate customer or order workflow on the website instead.

## 9. What customers can do on the store

The storefront includes product browsing through the shop, category, brand, and deal pages; product detail pages; a cart and checkout; and customer account pages. Customers can use the wishlist, save addresses, view orders and notifications, and access account features such as rewards/wallet information where available. The checkout supports card payment through Stripe and Cash on Delivery. The site also includes blog, contact, help/FAQ, and newsletter experiences.

These are customer-facing features. For example, creating a product in Studio supplies catalog content, while order processing is separate from editing product content.

## 10. Safe publishing checklist

Before publishing a content change:

- Check spelling, price, discount, stock, and image quality.
- Confirm the product references the correct category and brand.
- Confirm the product type and optional product details are appropriate for the item.
- Make sure the content is intended to be public; published content is visible on the storefront.
- After publishing, check the relevant live page. A page that was already open may need to be refreshed.
- Never copy API tokens or customer/payment details into public content, chat, or source control.

Published Sanity content is fetched without the project's previous application caching, so refreshing the storefront after publishing should show the latest published content. A draft will not appear to shoppers until it is published.

## 11. Troubleshooting

- **I cannot open `/studio`:** Confirm you are signed in with a Sanity account that has access to the correct project and dataset.
- **A product is missing from the storefront:** Confirm it is published, has the required fields, and has the correct category/brand references. Check stock and the page filters as well.
- **A category or brand is missing from a product picker:** Create and publish it first, then reopen or refresh the product document.
- **A change is not visible yet:** Make sure you published rather than leaving a draft, then refresh the relevant storefront page.
- **A field is missing in Studio:** Ask a developer to add it to the project's schema.
- **The countdown is not active:** Check that the Deal Countdown document has a future end date and is published.

For access, payment, or data problems, contact the site owner rather than editing system records to work around the issue.
