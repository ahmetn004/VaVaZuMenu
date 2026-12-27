import hotImg from './assets/kafeitopli.webp'
import freshImg from './assets/cijedjeni.webp'
import sodaImg from './assets/gazirani.webp'
import softImg from './assets/negazirani.webp'
import energyImg from './assets/enrgetski.webp'
import waterImg from './assets/vode.webp'
import dessertImg from './assets/kolaci.webp'
import img_kafa from './assets/kafa.webp'
import img_kapucino from './assets/kapucino.webp'
import img_nes from './assets/nes.webp'
import img_toplacokolada from './assets/toplacokolada.webp'
import img_frape from './assets/frape.webp'
import img_turska from './assets/turska.webp'
import img_caj from './assets/caj.webp'
import img_cijedjenanarandza from './assets/cijedjenanarandza.webp'
import img_limunada from './assets/limunada.webp'
import img_pepsi from './assets/pepsi.webp'
import img_pepsimax from './assets/pepsimax.webp'
import img_mirinda from './assets/mirinda.webp'
import img_evervesslbitter from './assets/evervesslbitter.webp'
import img_7up from './assets/7up.webp'
import img_evervesstonic from './assets/evervesstonic.webp'
import img_cockta from './assets/cockta.webp'
import img_cocktazero from './assets/cocktazero.webp'
import img_jabuka from './assets/jabuka.webp'
import img_narandza from './assets/narandza.webp'
import img_borovnica from './assets/borovnica.webp'
import img_jagoda from './assets/jagoda.webp'
import img_breskva from './assets/breskva.webp'
import img_solamulti from './assets/solamulti.webp'
import img_solaice from './assets/solaice.webp'
import img_cedevita from './assets/cedevita.webp'
import img_guarana from './assets/guarana.webp'
import img_ultra from './assets/ultra.webp'
import img_redbull from './assets/redbull.webp'
import img_knjazlimun from './assets/knjazlimun.webp'
import img_kolaci from './assets/kolaci.webp'
import img_kup from './assets/kup.webp'
import img_aquaviva from './assets/aquaviva.webp'
import img_knjazkisela from './assets/knjazkisela.webp'
import img_sanpellegrino from './assets/sanpellegrino.webp'
import img_acquapanna from './assets/acquapanna.webp'

export type CategoryId = 'hot' | 'fresh' | 'soda' | 'soft' | 'energy' | 'water' | 'dessert'

export type Variant = { label: string; price: number }

export type MenuItem = {
  name: string
  description?: string
  /** Price of the item, or the lowest price when `variants` is set. */
  price: number
  tag?: string
  /** Only for items sold in more than one size (e.g. small / large water). */
  variants?: Variant[]
  /** Optional own picture. Import it at the top and set `image: myImg`. Falls back to the category picture. */
  image?: string
}

export type Category = {
  id: CategoryId
  label: string
  /** Short label for the quick-jump buttons */
  nav: string
  tagline: string
  image: string
  items: MenuItem[]
}

export const CURRENCY = 'din'

const small = 'Small'
const large = 'Large'
const l075 = '0.75 l'

const water = (name: string, a: [string, number], b: [string, number], image: string): MenuItem => ({
  name,
  image,
  price: a[1],
  variants: [
    { label: a[0], price: a[1] },
    { label: b[0], price: b[1] },
  ],
})

export const categories: Category[] = [
  {
    id: 'hot',
    label: 'Hot drinks & coffee',
    nav: 'Coffee',
    tagline: 'Julius Meinl coffee',
    image: hotImg,
    items: [
      { name: 'Espresso', image: img_kafa, price: 150 },
      { name: 'Macchiato', image: img_kafa, price: 150 },
      { name: 'Cappuccino', image: img_kapucino, price: 150 },
      { name: 'Instant coffee', image: img_nes, description: 'Served hot or cold', price: 200 },
      { name: 'Hot Chocolate', image: img_toplacokolada, price: 200 },
      { name: 'Frappé', image: img_frape, price: 200 },
      { name: 'Turkish Coffee', image: img_turska, price: 120 },
      { name: 'Tea', image: img_caj, description: 'Mint, chamomile, fruit tea, ginger', price: 150 },
    ],
  },
  {
    id: 'fresh',
    label: 'Fresh juices',
    nav: 'Juices',
    tagline: 'Squeezed to order',
    image: freshImg,
    items: [
      { name: 'Fresh Orange Juice', image: img_cijedjenanarandza, price: 300 },
      { name: 'Lemonade', image: img_limunada, price: 200 },
    ],
  },
  {
    id: 'soda',
    label: 'Carbonated drinks',
    nav: 'Fizzy',
    tagline: 'Pepsi corporation',
    image: sodaImg,
    items: [
      { name: 'Pepsi', image: img_pepsi, price: 200 },
      { name: 'Pepsi Max', image: img_pepsimax, price: 200 },
      { name: 'Mirinda', image: img_mirinda, price: 200 },
      { name: 'Evervess Bitter Lemon', image: img_evervesslbitter, price: 220 },
      { name: '7UP', image: img_7up, price: 200 },
      { name: 'Evervess Tonic', image: img_evervesstonic, price: 220 },
      { name: 'Cockta', image: img_cockta, price: 200 },
      { name: 'Cockta Zero', image: img_cocktazero, price: 200 },
    ],
  },
  {
    id: 'soft',
    label: 'Non-carbonated drinks',
    nav: 'Still',
    tagline: 'Cube by Tube program',
    image: softImg,
    items: [
      { name: 'Apple', image: img_jabuka, price: 230 },
      { name: 'Orange', image: img_narandza, price: 230 },
      { name: 'Blueberry', image: img_borovnica, price: 230 },
      { name: 'Strawberry', image: img_jagoda, price: 230 },
      { name: 'Peach', image: img_breskva, price: 230 },
      { name: 'Sola Multivitamin', image: img_solamulti, price: 200 },
      { name: 'Sola Ice Tea', image: img_solaice, price: 200 },
      { name: 'Cedevita', image: img_cedevita, description: 'Orange, lemon, lime, lemongrass', price: 170 },
    ],
  },
  {
    id: 'energy',
    label: 'Energy drinks',
    nav: 'Energy',
    tagline: 'A little extra push',
    image: energyImg,
    items: [
      { name: 'Guarana', image: img_guarana, price: 200 },
      { name: 'Ultra Energy', image: img_ultra, price: 200 },
      { name: 'Red Bull', image: img_redbull, price: 350 },
    ],
  },
  {
    id: 'water',
    label: 'Water',
    nav: 'Water',
    tagline: 'Mineral and spring water',
    image: waterImg,
    items: [
      water('Aqua Viva', [small, 170], [l075, 300], img_aquaviva),
      water('Knjaz Miloš', [small, 170], [l075, 300], img_knjazkisela),
      { name: 'Knjaz Miloš Lemon', image: img_knjazlimun, price: 200 },
      water('San Pellegrino', [small, 250], [large, 400], img_sanpellegrino),
      water('Acqua Panna', [small, 250], [large, 400], img_acquapanna),
    ],
  },
  {
    id: 'dessert',
    label: 'Cakes',
    nav: 'Cakes',
    tagline: 'Sweet endings',
    image: dessertImg,
    items: [
      { name: 'Cake', image: img_kolaci, description: 'Various kinds, the selection changes', price: 350 },
      { name: 'Cup', image: img_kup, description: 'Chocolate or fruit', price: 350 },
    ],
  },
]

export const formatNumber = (n: number) => String(n)
export const formatPrice = (n: number) => `${n} ${CURRENCY}`
/** "170 / 300 din" for items with several sizes. */
export const formatItemPrice = (item: MenuItem) =>
  item.variants ? `${item.variants.map((v) => v.price).join(' / ')} ${CURRENCY}` : formatPrice(item.price)
