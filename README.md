# Central Church — two homepage concepts

First-pass static redesign. No build tools, frameworks, scripts, forms or external fonts.

- `index.html`: standard light sky blue, white and gold design.
- `christmas/index.html`: December design in forest green, royal blue, metallic red and gold.
- `assets/site.css`: shared styles and the standard palette.
- `assets/christmas.css`: seasonal palette and illustration effects.
- `assets/nativity.webp`: original AI-generated Nativity artwork, not a historical photograph.

## Preview

Open either HTML file directly, or run `python3 -m http.server --bind 127.0.0.1 8080` from the repository root and visit http://127.0.0.1:8080/ or http://127.0.0.1:8080/christmas/.

Alternate-edition links in the footer are for review. For production, engineering can select the appropriate index manually or configure a December-only server-side route in America/New_York. No automatic switching is implemented.

## Editing conventions

- Keep both editions plain HTML and CSS. No build step or JavaScript is needed for navigation or content.
- Use readable markup with four-space indentation and one CSS declaration per line. Keep selectors and custom properties named for their purpose.
- Put shared presentation in the stylesheet and keep seasonal effects in the Christmas stylesheet. When changing navigation or the service schedule, update both pages together.
- Use comments for non-obvious decisions or constraints rather than restating the markup.

## Source and review

Church details and schedule are based on https://centralchurchderry.org/ and https://centralchurchderry.org/contact/. The church building photograph is from https://centralchurchderry.org/our-history/ (caption Central Congregational Church – 2026): https://centralchurchderry.org/wp-content/uploads/2026/07/image-77.png. The sanctuary image is from https://centralchurchderry.org/about-us/: https://centralchurchderry.org/wp-content/uploads/2026/08/Group-310-1.png. Both previews currently load the photographs from the live site. Confirm display and download into local assets before deployment; retain owner permission. The Nativity image is packaged locally. The cross/steeple symbol is a provisional graphic, not an official logo.

Review church copy, regular service schedules and seasonal events with church leadership. No Christmas Eve or Christmas Day service time has been assumed. Existing events, beliefs, history, galleries, ministries, giving and sermons are linked rather than duplicated. Verify all links and test responsive layout in real browsers before deployment. Remove noindex only after approval. These are replacement homepage concepts, not a migration of the existing WordPress site.
