# Central Church — two homepage concepts

First-pass static redesign. No build tools, frameworks, scripts, forms or external fonts.

- `index.html`: standard light sky blue, white and gold design.
- `index-christmas.html`: December design in forest green, royal blue, metallic red and gold.
- `assets/nativity.webp`: original AI-generated Nativity artwork, not a historical photograph.

Preview: open either HTML page directly or run `python3 -m http.server 8080` from this directory. Alternate-edition links in the footer are for review. For production, engineering can select the appropriate index manually or configure a December-only server-side route in America/New_York. No automatic switching is implemented.

## Source and review

Church details and schedule are based on https://centralchurchderry.org/ and https://centralchurchderry.org/contact/. The church building photograph is from https://centralchurchderry.org/our-history/ (caption Central Congregational Church – 2026): https://centralchurchderry.org/wp-content/uploads/2026/07/image-77.png. The sanctuary image is from https://centralchurchderry.org/about-us/: https://centralchurchderry.org/wp-content/uploads/2026/08/Group-310-1.png. Both images are referenced remotely because the build environment cannot download them. Confirm display and download into local assets before deployment; retain owner permission. The Nativity image is packaged locally. The cross/steeple symbol is a provisional graphic, not an official logo.

Review church copy, regular service schedules and seasonal events with church leadership. No Christmas Eve or Christmas Day service time has been assumed. Existing events, beliefs, history, galleries, ministries, giving and sermons are linked rather than duplicated. Verify all links and test responsive layout in real browsers before deployment. Remove noindex only after approval. These are replacement homepage concepts, not a migration of the existing WordPress site.
