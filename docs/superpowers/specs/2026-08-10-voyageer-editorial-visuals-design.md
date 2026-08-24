# Voyageer Editorial Visuals Design

## Goal

Replace the generic homepage treatment with an editorial travel visual system that supports Voyageer’s premium positioning without presenting AI-generated imagery as product photography. Refresh the payment-method treatment so it looks intentional, consistent, and accessible.

## Approved Visual Direction

The homepage Hero uses the selected airport-departure concept: a dark, contemporary terminal, one distant traveler positioned at the right, and a clear central area for the existing white headline and calls to action. The scene uses Voyageer’s forest-green and warm-amber palette without containing brand marks, signage, copy, or watermarks.

## Asset Inventory

| Asset | Final path | Slot | Treatment |
| --- | --- | --- | --- |
| Airport departure Hero | `public/images/editorial/hero-airport-departure.png` | Homepage Hero | Full-bleed 16:9 image, `object-cover`, priority-loaded, with a dark green readability scrim. |
| Packing guide flat lay | `public/images/editorial/packing-guide-flat-lay.png` | Homepage “How to Pack Like a Pro” | 4:3 rounded editorial image; generic, unbranded travel preparation objects only. |
| Brand-story departure | `public/images/editorial/brand-story-departure.png` | Homepage “Built for Travelers, by Travelers” | 4:3 rounded lifestyle image; distant travelers, no brands or product focus. |
| Morning station | `public/images/editorial/about-station-morning.png` | About-page banner | 16:9 rounded editorial banner; distant traveler and landscape, no brands or product focus. |

All four assets are local PNG files. They replace only editorial photography; catalog product imagery remains untouched.

## Page Changes

### Homepage

- Replace the gradient-only Hero background with the approved airport asset while retaining all existing text, navigation targets, deal card, and entrance animation behavior.
- Add a responsive image overlay that is darkest at the center and lower half, preventing contrast regressions for white text on desktop and mobile.
- Replace the current mountain-hiking guide photo and camera/map brand-story photo with the new editorial assets.
- Preserve the existing 4:3 section image containers and `rounded-2xl` treatment.

### About Page

- Replace the reused camera/map photograph with the dedicated 16:9 morning-station banner.
- Preserve the current layout, copy, calls to action, and 16:9 rounded container.

## Payment Method Treatment

- Keep the currently displayed methods: Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and Discover.
- Replace manually drawn logo SVG markup with the MIT-licensed `react-payment-icons` package, which supplies each method’s brand asset by ID.
- Render each logo within an identical 48×32px white card, using a 6px radius, a soft neutral border, 6px spacing, and a non-interactive presentation role.
- Use CSS sizing to prevent distorted logos; cards retain a white surface in both the light checkout area and the dark footer.
- Keep explicit accessible labels for every logo and do not add payment methods that the checkout flow does not already advertise.

## Verification

- Run lint and a production build after implementation.
- Inspect the homepage and About page at desktop and mobile widths. Check Hero readability, image crop safety, layout stability, keyboard navigation, and payment-logo visibility on both light and dark backgrounds.
- Compare the rendered Hero to the selected image at the same desktop viewport. Resolve high- and medium-severity visual deviations before handoff.

## Non-Goals

- No changes to catalog product images, product data, checkout behavior, payment processing, backend APIs, routes, legal text, or analytics.
- No generated brand logos or in-image textual content.
