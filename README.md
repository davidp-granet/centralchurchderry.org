# Central Church static site

This review build is plain HTML, CSS and JavaScript. It has no build step. The homepage, Visit, About, Ministries, Events, Watch and Contact are local pages; Christmas remains a separate seasonal preview. Giving, directions and the church's YouTube streams use their respective external services.

## Preview

Run `python3 -m http.server --bind 127.0.0.1 8080` from the repository root and open [the homepage](http://127.0.0.1:8080/). The [Christmas preview](http://127.0.0.1:8080/christmas/) is linked in the footer; there is no automatic seasonal switch.

The homepage handwriting enhancement plays once per page load. Without JavaScript or with reduced motion, the completed lettering is visible. Navigation and essential visitor information do not depend on JavaScript.

## Artwork and publication

The desktop exterior (`assets/church-exterior-front-afternoon.webp`) is an AI-assisted concept based on reference images, not a documentary photograph. Review it with church leadership before using it on the live site. The narrow-screen hero references the church's [genuine exterior photo](https://centralchurchderry.org/wp-content/uploads/2026/07/Group-293-2.png) at its original aspect ratio. External church photographs are not bundled; confirm display permissions and credit before deployment. The locally packaged Nativity illustration is also AI-generated. The cross and steeple symbol is provisional.

Confirm copy, service times, seasonal events and the imagery with church leadership before replacing the live site. Leave the preview's noindex directives in place until publication is approved.

## Editing conventions

Use four-space HTML indentation, one CSS declaration per line, and names that describe purpose. Keep shared styles in `assets/site.css` and page-specific and seasonal styles in their respective files. Keep the shared navigation and service information consistent across pages. Comment on non-obvious constraints rather than restating the code.
