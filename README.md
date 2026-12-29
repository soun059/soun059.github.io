# My portfolio

The portfolio of Soujanna Dutta, in Material Design 3 style.

**See it live: <https://soun059.github.io>**

- Bottom navigation bar on phones, side rail on larger screens
- Light and dark theme: follows the device, or use the button
- Plain HTML, CSS and JavaScript, with nothing to install or build
- Fonts and icons are included, so no outside services are contacted

## Run it on your computer

```bash
git clone https://github.com/soun059/soun059.github.io.git
```

Then open `index.html` in a browser.

## Edit it

| To change | Edit |
| --- | --- |
| Jobs, education and the "More projects" cards | `js/data.js` |
| Introduction, main projects, skills, about, links | `index.html` |
| Colours | The list at the top of `css/main.css` (light first, then dark) |
| Photo | Replace `image/profile.jpg` with a square picture |

Before adding a photo, remove its hidden data, which can include the place where
it was taken: `magick photo.jpg -auto-orient -strip profile.jpg`

The pages in `my_portfolio` only forward old links to the new address.

## Publish

Push to `master`. GitHub Pages updates the site after a minute or two.

## Credits

[Material Symbols](https://fonts.google.com/icons) (Apache 2.0),
[Simple Icons](https://simpleicons.org) (CC0) and
[Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex) (SIL Open Font License).
The street scene is from the [OpenCV](https://github.com/opencv/opencv) samples.
