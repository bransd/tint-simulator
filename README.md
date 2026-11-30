# The Trim Shop website and tint simulator

Static site for The Trim Shop, 103 W Marshall Ave, Longview, TX. Plain HTML, CSS and JavaScript, no build step, hosted on GitHub Pages.

The site is one scrolling page, `index.html`, in the Clean look (white, Inter, the shop's red). A tab menu stays at the top, jumps to Home, Services, Tint Simulator, Our Work, About and Contact, and highlights the section on screen. The other two trial looks (Bold and Classic) were retired once the shop picked Clean; they are still in the git history.

The Tint Simulator section has a built-in simulator with four vehicles (sedan, SUV, pickup and coupe), drawn from `img/cars.jpg` with the window outlines in `js/site.js`. Front windows offer 25% (the Texas limit) and lighter. The film specs list no 25% shade, so the heat numbers show a dash for it.

The original 16-vehicle simulator app is still in `simulator/`, but the site doesn't link to it. Old links to this repo's address with `?embed=true` are sent on to `simulator/`, so anything that still embeds the old address keeps working.

## Files

- `index.html`: the whole site, one section per tab
- `404.html`: page not found
- `services.html`, `tint-simulator.html`, `our-work.html`, `about.html` and `classic.html`: the old preview pages, which now just forward to the matching section of `index.html` so shared links keep working. They can be deleted once nobody uses them.

Styles are in `css/site.css`, the script in `js/site.js`, and photos in `img/`. The storefront photos (`img/shop-front-v2.jpg` for the banner, with a reflected person edited out of the door glass, and `img/shop-corner.jpg` in About) show the building after its new charcoal and red paint.

## Contact form

The form in the Contact section of `index.html` is built but not connected yet. Until it is, pressing Send asks people to call 903-753-7456 instead.

To switch it on, set the form's `action` to a form service's address and change `data-ready="no"` to `data-ready="yes"`. The script posts the fields (name, phone, email, message, subject) as form data and asks for a JSON reply, which works with the common free services:

- **FormSubmit** (no account): set `action` to `https://formsubmit.co/ajax/` followed by the shop's email address. The first message sends a confirmation email to that address, and someone has to click it. FormSubmit then gives a random alias to use in place of the address so it isn't visible in the page.
- **Web3Forms**: get an access key for the shop's email address on its site, set `action` to `https://api.web3forms.com/submit`, and add `<input type="hidden" name="access_key" value="…">` inside the form.

A hidden `website` field catches spam bots. Messages that fill it in are dropped.

## Before it replaces trimshoplongview.com

1. Remove `<meta name="robots" content="noindex">` from `index.html` and `404.html`. It keeps search engines from listing this preview copy.
2. Add a `CNAME` file containing `trimshoplongview.com`, and set the custom domain under Settings > Pages.
3. Point the domain's DNS at GitHub Pages, then turn on Enforce HTTPS.
4. Swap in the original Our Work photo files from the shop. The current ones are screen captures from the old site.
