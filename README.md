# MeetLife Beauty Salon — 2027 website

The static site preserves the salon's branding and uses the supplied real salon and client work photographs. Navigation: Home, Price List, Our Team, Visit Us. Legacy Services and Gallery paths still redirect. The Visit Us page retains contact.html for old links.

- Our Team includes the owner-provided bios, individual Setmore links and a shared, responsive gallery of 13 original work photos. The photos were not assigned to a stylist because their individual attribution was not provided.
- Each gallery photo can be viewed at full size with previous/next and keyboard controls. No JavaScript is required to open an image directly.
- All external anchor links open in a new tab; the existing local booking redirect is preserved.
- The Stomach waxing starting price is $35+. Other prices are unchanged.
- Parking space-number details were removed. The garage recommendation is qualified because the current hourly garage rate was not published by the city. The city sources are linked on Visit Us.
- Business hours remain Mon–Sat 10 AM–7 PM, Sun 10 AM–5 PM.
- Copyright updated to 2027 at the owner's request.

## Maintaining the portfolio

Add authorized client photos in assets/photos/work/ and add a portfolio-tile figure to the gallery in about.html. Each anchor links to the original image and its image element has descriptive alt text and accurate intrinsic dimensions. The lightbox automatically includes all portfolio-image anchors.

Before deployment, verify permission to publish each client photo, especially photos with children or recognizable faces. No live deployment or DNS changes are made by this package.

Upload these files to the existing hosting document root after review. Preserve CNAME and custom domain settings.
