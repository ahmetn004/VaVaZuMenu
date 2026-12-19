import coffeeImg from './assets/coffee.webp'
import hotImg from './assets/hot.webp'
import softImg from './assets/soft.webp'
import sodaImg from './assets/soda.webp'
import dessertImg from './assets/dessert.webp'

export type CategoryId = 'coffee' | 'hot' | 'soft' | 'soda' | 'dessert'

export type MenuItem = {
  name: string
  description: string
  price: number
  tag?: string
  sizes?: boolean
  /** Optional own picture. Import it at the top and set `image: myImg`. Falls back to the category picture. */
  image?: string
}

export type Category = {
  id: CategoryId
  label: string
  tagline: string
  image: string
  items: MenuItem[]
}

export const CURRENCY = '€'

export const categories: Category[] = [
  {
    id: 'coffee',
    label: 'Coffee',
    tagline: 'Single-origin beans, roasted weekly',
    image: coffeeImg,
    items: [
      { name: 'Espresso', description: 'Short, dense, caramel crema', price: 1.8, sizes: false },
      { name: 'Cappuccino', description: 'Espresso, steamed milk, velvet foam', price: 2.6, tag: 'Popular', sizes: true },
      { name: 'Flat White', description: 'Double ristretto, silky microfoam', price: 3.0, sizes: true },
      { name: 'Caffè Latte', description: 'Mellow espresso with lots of milk', price: 2.9, sizes: true },
      { name: 'Vavazu Signature', description: 'Espresso, honey, sea salt, oat milk', price: 3.6, tag: 'House', sizes: true },
      { name: 'Iced Americano', description: 'Double shot over ice and water', price: 2.7, sizes: true },
    ],
  },
  {
    id: 'hot',
    label: 'Hot drinks',
    tagline: 'Slow comfort in a cup',
    image: hotImg,
    items: [
      { name: 'Hot Chocolate', description: 'Belgian dark chocolate, whipped cream', price: 3.2, tag: 'Popular', sizes: true },
      { name: 'Matcha Latte', description: 'Ceremonial matcha, steamed milk', price: 3.5, sizes: true },
      { name: 'Chai Latte', description: 'Spiced black tea, cinnamon, cardamom', price: 3.3, sizes: true },
      { name: 'Herbal Tea', description: 'Chamomile, mint or lemon verbena', price: 2.2, sizes: false },
      { name: 'Black Tea', description: 'Earl Grey or English Breakfast', price: 2.0, sizes: false },
    ],
  },
  {
    id: 'soft',
    label: 'Soft drinks',
    tagline: 'Fresh pressed, never from concentrate',
    image: softImg,
    items: [
      { name: 'Fresh Orange', description: 'Squeezed to order', price: 3.4, tag: 'Fresh', sizes: true },
      { name: 'Strawberry Lemonade', description: 'Strawberries, lemon, mint, ice', price: 3.6, tag: 'Popular', sizes: true },
      { name: 'Iced Peach Tea', description: 'Cold-brewed black tea, peach', price: 3.0, sizes: true },
      { name: 'Berry Smoothie', description: 'Mixed berries, banana, yoghurt', price: 4.2, sizes: true },
      { name: 'Still Water', description: '0.5 l bottle', price: 1.5, sizes: false },
    ],
  },
  {
    id: 'soda',
    label: 'Soda',
    tagline: 'Crisp, cold and bubbly',
    image: sodaImg,
    items: [
      { name: 'Tonic & Lime', description: 'Classic tonic water, fresh lime', price: 2.8, tag: 'Popular', sizes: false },
      { name: 'Coca-Cola', description: '0.33 l glass bottle', price: 2.4, sizes: false },
      { name: 'Ginger Beer', description: 'Spicy and fiery, served on ice', price: 2.9, sizes: false },
      { name: 'Sparkling Water', description: '0.5 l bottle', price: 1.8, sizes: false },
      { name: 'Espresso Tonic', description: 'Tonic, ice, a shot of espresso', price: 3.4, tag: 'House', sizes: false },
    ],
  },
  {
    id: 'dessert',
    label: 'Desserts',
    tagline: 'Sweet endings, baked in-house',
    image: dessertImg,
    items: [
      { name: 'Cheesecake', description: 'New York style, berry compote', price: 4.2, tag: 'Popular', sizes: false },
      { name: 'Chocolate Brownie', description: 'Warm, fudgy, with sea salt', price: 3.4, sizes: false },
      { name: 'Tiramisu', description: 'Mascarpone, espresso, cocoa', price: 4.5, sizes: false },
      { name: 'Croissant', description: 'Butter croissant, baked fresh daily', price: 2.4, sizes: false },
    ],
  },
]

export const SIZES = [
  { id: 'S', label: 'Small', ml: 250, add: 0 },
  { id: 'M', label: 'Medium', ml: 350, add: 0.5 },
  { id: 'L', label: 'Large', ml: 450, add: 1 },
] as const

export const formatPrice = (n: number) => `${n.toFixed(2)} ${CURRENCY}`
