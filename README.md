# The Trim Shop website and tint simulator

Static site for The Trim Shop, 103 W Marshall Ave, Longview, TX. Plain HTML, CSS and JavaScript, no build step, hosted on GitHub Pages.

The site's Tint Simulator page has its own built-in simulator with four vehicles (sedan, SUV, pickup and coupe), drawn from `img/cars.jpg` with the window outlines in `js/site.js`. Front windows offer 25% (the Texas limit) and lighter. The film specs list no 25% shade, so the heat numbers show a dash for it.

The original 16-vehicle simulator app is still in `simulator/`, but the site doesn't link to it. Old links to this repo's address with `?embed=true` are sent on to `simulator/`, so anything that still embeds the old address keeps working.

## Pages

- `index.html`: Home
- `services.html`: Services and the Texas tint law summary
- `tint-simulator.html`: the simulator page, with the built-in four-vehicle simulator
- `our-work.html`: photo gallery
- `about.html`: About and contact, with a Google map
- `404.html`: page not found

Styles are in `css/site.css`, the script in `js/site.js`, and photos in `img/`.

## Three looks while we decide

Every page has a bar at the top to switch between three looks. The choice is remembered in the browser.

- **Clean** (white, Inter) and **Bold** (black, Barlow Condensed) use the separate pages: `index.html`, `services.html`, `tint-simulator.html`, `our-work.html` and `about.html`.
- **Classic** (slate blue and red, Roboto Slab headings) is one scrolling page, `classic.html`, with a tab menu that stays at the top and jumps to Home, Services, Simulator, Our Work, About and Contact. Picking Classic on any page opens `classic.html` at the matching section, and picking Clean or Bold there goes back to the matching page.

Once a look is picked:

1. Delete the `<div class="mock">…</div>` bar from each page.
2. For Clean or Bold, change the theme script in each page's `<head>` so it always sets the chosen look (`"a"` for Clean, `"b"` for Bold), and delete `classic.html`.
3. For Classic, make `classic.html` the new `index.html` and delete the separate pages. The contact form there works the same way as below.

## Contact form

The form on `about.html` (and in the Contact section of `classic.html`) is built but not connected yet. Until it is, pressing Send asks people to call 903-753-7456 instead.

To switch it on, set the form's `action` to a form service's address and change `data-ready="no"` to `data-ready="yes"`. The script posts the fields (name, phone, email, message, subject) as form data and asks for a JSON reply, which works with the common free services:

- **FormSubmit** (no account): set `action` to `https://formsubmit.co/ajax/` followed by the shop's email address. The first message sends a confirmation email to that address, and someone has to click it. FormSubmit then gives a random alias to use in place of the address so it isn't visible in the page.
- **Web3Forms**: get an access key for the shop's email address on its site, set `action` to `https://api.web3forms.com/submit`, and add `<input type="hidden" name="access_key" value="…">` inside the form.

A hidden `website` field catches spam bots. Messages that fill it in are dropped.

## Before it replaces trimshoplongview.com

1. Remove `<meta name="robots" content="noindex">` from every page. It keeps search engines from listing this preview copy.
2. Add a `CNAME` file containing `trimshoplongview.com`, and set the custom domain under Settings > Pages.
3. Point the domain's DNS at GitHub Pages, then turn on Enforce HTTPS.
4. Swap in the original photo files from the shop. The current ones are screen captures from the old site.
