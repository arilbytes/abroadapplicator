// Poster images for the HRMS announcement slider. Use landscape images (about 1600 x 500 px, ratio 16:5).
// To use your own: put the file in src/assets/posters/, import it here and set src to it, for example:
//   import holiday from '../assets/posters/holiday.jpg'   ...   { id: 'p1', alt: 'Year-end holiday schedule', src: holiday }
// The three below are generated placeholders so the slider works before you add real images.
const demo = (title, line, from, to) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="1600" height="500" fill="url(#g)"/><text x="100" y="230" font-family="Arial, sans-serif" font-size="68" font-weight="700" fill="#fff">${title}</text><text x="100" y="310" font-family="Arial, sans-serif" font-size="34" fill="#fff" fill-opacity=".85">${line}</text></svg>`)

export const POSTERS = [
  { id: 'p1', alt: 'Year-end holiday schedule', src: demo('Year-end holiday schedule', 'Office closed 25 Dec to 1 Jan', '#01033D', '#2563EB') },
  { id: 'p2', alt: 'Performance review cycle', src: demo('Performance review cycle', 'Self-review forms open on 1 December', '#0B3D2E', '#20594D') },
  { id: 'p3', alt: 'Partner university onboarding', src: demo('Partner university onboarding', 'Training for the counselling team', '#4A1D5C', '#B83280') },
]