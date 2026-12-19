import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'bs'

/** English text -> Bosnian. Anything missing falls back to the English text. */
const bs: Record<string, string> = {
  // UI
  'Open now': 'Otvoreno',
  'Best on Balkan est. 1981': 'Najbolji na Balkanu od 1981.',
  "Today's menu": 'Današnji meni',
  'Sip slow.': 'Pijuckaj polako.',
  'Stay awhile.': 'Ostani još malo.',
  'Menu categories': 'Kategorije menija',
  Explore: 'Istraži',
  'Swipe to spin, tap a card to open it': 'Prevuci za rotaciju, dodirni karticu da je otvoriš',
  'Prices include VAT · Ask us about plant-based milk': 'Cijene uključuju PDV · Pitajte nas za biljno mlijeko',
  'Drag to spin': 'Povuci za rotaciju',
  Close: 'Zatvori',
  Size: 'Veličina',
  Open: 'Otvori',
  'Rotate to': 'Rotiraj na',
  treats: 'poslastica',
  drinks: 'pića',
  Small: 'Mala',
  Medium: 'Srednja',
  Large: 'Velika',
  Language: 'Jezik',

  // Tags
  Popular: 'Popularno',
  House: 'Preporuka kuće',
  Fresh: 'Svježe',

  // Categories
  Coffee: 'Kafa',
  'Hot drinks': 'Topli napici',
  'Soft drinks': 'Bezalkoholna pića',
  Soda: 'Gazirani sokovi',
  Desserts: 'Deserti',
  'Single-origin beans, roasted weekly': 'Zrna jednog porijekla, pržena sedmično',
  'Slow comfort in a cup': 'Spora ugoda u šolji',
  'Fresh pressed, never from concentrate': 'Svježe cijeđeno, nikad iz koncentrata',
  'Crisp, cold and bubbly': 'Svježe, hladno i pjenušavo',
  'Sweet endings, baked in-house': 'Slatki završetak, pečen u kući',

  // Coffee
  Cappuccino: 'Kapućino',
  'Vavazu Signature': 'Vavazu specijal',
  'Iced Americano': 'Ledeni americano',
  'Short, dense, caramel crema': 'Kratak, gust, s karamelnom kremom',
  'Espresso, steamed milk, velvet foam': 'Espresso, zagrijano mlijeko, baršunasta pjena',
  'Double ristretto, silky microfoam': 'Dupli ristretto, svilenkasta mikropjena',
  'Mellow espresso with lots of milk': 'Blagi espresso s puno mlijeka',
  'Espresso, honey, sea salt, oat milk': 'Espresso, med, morska so, ovseno mlijeko',
  'Double shot over ice and water': 'Dupli espresso preko leda i vode',

  // Hot drinks
  'Hot Chocolate': 'Topla čokolada',
  'Herbal Tea': 'Biljni čaj',
  'Black Tea': 'Crni čaj',
  'Belgian dark chocolate, whipped cream': 'Belgijska tamna čokolada, šlag',
  'Ceremonial matcha, steamed milk': 'Ceremonijalna matcha, zagrijano mlijeko',
  'Spiced black tea, cinnamon, cardamom': 'Začinjeni crni čaj, cimet, kardamom',
  'Chamomile, mint or lemon verbena': 'Kamilica, nana ili limunska verbena',
  'Earl Grey or English Breakfast': 'Earl Grey ili English Breakfast',

  // Soft drinks
  'Fresh Orange': 'Svježa narandža',
  'Strawberry Lemonade': 'Limunada od jagode',
  'Iced Peach Tea': 'Ledeni čaj od breskve',
  'Berry Smoothie': 'Smoothie od bobičastog voća',
  'Still Water': 'Negazirana voda',
  'Squeezed to order': 'Cijeđena po narudžbi',
  'Strawberries, lemon, mint, ice': 'Jagode, limun, nana, led',
  'Cold-brewed black tea, peach': 'Hladno ekstrahovan crni čaj, breskva',
  'Mixed berries, banana, yoghurt': 'Miješano bobičasto voće, banana, jogurt',
  '0.5 l bottle': 'Boca od 0,5 l',

  // Soda
  'Tonic & Lime': 'Tonik i limeta',
  'Ginger Beer': 'Đumbir pivo',
  'Sparkling Water': 'Gazirana voda',
  'Classic tonic water, fresh lime': 'Klasični tonik, svježa limeta',
  '0.33 l glass bottle': 'Staklena boca od 0,33 l',
  'Spicy and fiery, served on ice': 'Ljuto i žestoko, služi se s ledom',
  'Tonic, ice, a shot of espresso': 'Tonik, led, espresso',

  // Desserts
  Cheesecake: 'Čizkejk',
  'Chocolate Brownie': 'Čokoladni brauni',
  Croissant: 'Kroasan',
  'New York style, berry compote': 'Njujorški stil, kompot od bobičastog voća',
  'Warm, fudgy, with sea salt': 'Topao, gust, s morskom soli',
  'Mascarpone, espresso, cocoa': 'Mascarpone, espresso, kakao',
  'Butter croissant, baked fresh daily': 'Kroasan s maslacem, svaki dan svježe pečen',
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (s: string) => string }

const LangContext = createContext<Ctx>({ lang: 'bs', setLang: () => {}, t: (s) => s })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') === 'en' ? 'en' : 'bs'))

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang === 'bs' ? 'bs' : 'en'
  }, [lang])

  const t = (s: string) => (lang === 'bs' ? (bs[s] ?? s) : s)
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
