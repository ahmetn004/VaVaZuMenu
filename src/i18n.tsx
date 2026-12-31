import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'bs' | 'sr' | 'en' | 'it' | 'de'

export const LANGS: { id: Lang; name: string }[] = [
  { id: 'bs', name: 'Bosanski' },
  { id: 'sr', name: 'Srpski' },
  { id: 'en', name: 'English' },
  { id: 'it', name: 'Italiano' },
  { id: 'de', name: 'Deutsch' },
]

type Row = [bs: string, it: string, de: string, sr?: string]

/** English text -> [Bosnian, Italian, German, Serbian]. Serbian is given only where it differs from Bosnian. Anything missing falls back to the English text. */
const rows: Record<string, Row> = {
  // UI
  'Best on Balkan est. 1981': ['Najbolji na Balkanu od 1981.', 'Il migliore dei Balcani dal 1981', 'Der Beste auf dem Balkan seit 1981'],
  "Today's menu": ['Današnji meni', 'Il menu di oggi', 'Heutige Karte'],
  'I’m at VaVaZu,': ['Evo me u VaVaZu,', 'Sono al VaVaZu,', 'Bin im VaVaZu,'],
  'come have a coffee.': ['hajd’ na kafu.', 'vieni a prendere un caffè.', 'komm auf einen Kaffee.'],
  'Menu categories': ['Kategorije menija', 'Categorie del menu', 'Menükategorien'],
  Explore: ['Istraži', 'Esplora', 'Entdecken'],
  'Swipe to spin, tap a card to open it': [
    'Prevuci za rotaciju, dodirni karticu da je otvoriš',
    'Scorri per ruotare, tocca una scheda per aprirla',
    'Wischen zum Drehen, Karte antippen zum Öffnen',
  ],
  'All rights reserved': ['Sva prava zadržana', 'Tutti i diritti riservati', 'Alle Rechte vorbehalten'],
  'Made by Ahmet Nisic': ['Izradio Ahmet Nisic', 'Realizzato da Ahmet Nisic', 'Erstellt von Ahmet Nisic'],
  'Need a website? Call:': ['Kontakt za izradu sajta:', 'Contatto per siti web:', 'Kontakt für Webseiten:'],
  'Back to the website': ['Nazad na sajt', 'Torna al sito', 'Zurück zur Website'],
  'Drag to spin': ['Povuci za rotaciju', 'Trascina per ruotare', 'Zum Drehen ziehen'],
  Close: ['Zatvori', 'Chiudi', 'Schließen'],
  Size: ['Veličina', 'Formato', 'Größe'],
  Open: ['Otvori', 'Apri', 'Öffnen'],
  'Rotate to': ['Rotiraj na', 'Ruota su', 'Drehen zu'],
  treats: ['poslastica', 'dolci', 'Süßes'],
  drinks: ['pića', 'bevande', 'Getränke'],
  '0.33 l': ['0,33 l', '0,33 l', '0,33 l'],
  '0.75 l': ['0,75 l', '0,75 l', '0,75 l'],
  Juices: ['Cijeđeni', 'Spremute', 'Säfte', 'Ceđeni'],
  Fizzy: ['Gazirani', 'Frizzanti', 'Sprudel'],
  Still: ['Negazirani', 'Non gassate', 'Still'],
  Energy: ['Energetska', 'Energy', 'Energy'],
  'Served hot or cold': ['Topli ili hladni', 'Caldo o freddo', 'Heiß oder kalt'],
  'Orange, lemon, lime, lemongrass': ['Narandža, limun, limeta, limunska trava', 'Arancia, limone, lime, citronella', 'Orange, Zitrone, Limette, Zitronengras'],
  Language: ['Jezik', 'Lingua', 'Sprache'],

  // Categories
  'Hot drinks & coffee': ['Topli napici i kafa', 'Bevande calde e caffè', 'Heißgetränke & Kaffee'],
  'Julius Meinl coffee': ['Julius Meinl kafa', 'Caffè Julius Meinl', 'Julius Meinl Kaffee'],
  'Fresh juices': ['Cijeđeni sokovi', 'Spremute', 'Frisch gepresste Säfte', 'Ceđeni sokovi'],
  'Squeezed to order': ['Cijeđeno po narudžbi', 'Spremuto al momento', 'Frisch auf Bestellung gepresst', 'Ceđeno po narudžbini'],
  'Carbonated drinks': ['Gazirani sokovi', 'Bibite gassate', 'Kohlensäurehaltige Getränke'],
  'Pepsi corporation': ['Pepsi korporacija', 'Gruppo Pepsi', 'Pepsi-Konzern'],
  'Non-carbonated drinks': ['Negazirani sokovi', 'Bibite non gassate', 'Stille Getränke'],
  'Energy drinks': ['Energetska pića', 'Bevande energetiche', 'Energydrinks'],
  'A little extra push': ['Mali dodatni podstrek', 'Una spinta in più', 'Ein kleiner Extra-Kick'],
  Water: ['Vode', 'Acque', 'Wasser'],
  'Mineral and spring water': ['Mineralne i izvorske vode', 'Acque minerali e di sorgente', 'Mineral- und Quellwasser'],
  Cakes: ['Kolači', 'Dolci', 'Kuchen'],
  'Sweet endings': ['Slatki završetak', 'Un dolce finale', 'Süßer Abschluss'],

  // Hot drinks & coffee
  Coffee: ['Kafa', 'Caffè', 'Kaffee'],
  'Espresso, macchiato, long espresso with cold or warm milk and more': [
    'Espresso, macchiato, duži espresso s hladnim ili toplim mlijekom i drugo',
    'Espresso, macchiato, espresso lungo con latte freddo o caldo e altro',
    'Espresso, Macchiato, langer Espresso mit kalter oder warmer Milch und mehr',
    'Espresso, macchiato, duži espresso sa hladnim ili toplim mlekom i drugo',
  ],
  Cappuccino: ['Cappuccino','Cappuccino', 'Cappuccino'],
  'Instant coffee': ['Nescafé', 'Caffè solubile', 'Instantkaffee'],
  'Hot Chocolate': ['Topla čokolada', 'Cioccolata calda', 'Heiße Schokolade'],
  'Turkish Coffee': ['Turska kafa', 'Caffè turco', 'Türkischer Kaffee'],
  Tea: ['Čaj', 'Tè', 'Tee'],
  'Mint, chamomile, fruit tea, ginger': [
    'Nana, kamilica, voćni čaj, đumbir',
    'Menta, camomilla, tisana alla frutta, zenzero',
    'Minze, Kamille, Früchtetee, Ingwer',
  ],

  // Fresh juices
  'Fresh Orange Juice': ['Cijeđena narandža', 'Spremuta d’arancia', 'Frisch gepresster Orangensaft', 'Ceđena narandža'],
  Lemonade: ['Limunada', 'Limonata', 'Limonade'],

  // Carbonated
  'Evervess Tonic': ['Evervess Tonik', 'Evervess Acqua tonica', 'Evervess Tonic'],

  // Non-carbonated
  Apple: ['Jabuka', 'Mela', 'Apfel'],
  Orange: ['Narandža', 'Arancia', 'Orange'],
  Blueberry: ['Borovnica', 'Mirtillo', 'Heidelbeere'],
  Strawberry: ['Jagoda', 'Fragola', 'Erdbeere'],
  Peach: ['Breskva', 'Pesca', 'Pfirsich'],

  // Water
  'Knjaz Miloš Lemon': ['Knjaz Miloš limun', 'Knjaz Miloš limone', 'Knjaz Miloš Zitrone'],

  // Cakes
  Cake: ['Kolač', 'Torta', 'Kuchen'],
  'Various kinds, the selection changes': [
    'Razne vrste, ponuda se mijenja',
    'Vari tipi, l’offerta cambia',
    'Verschiedene Sorten, das Angebot wechselt',
    'Razne vrste, ponuda se menja',
  ],
  Cup: ['Kup', 'Coppa', 'Becher'],
  'Chocolate or fruit': ['Čokoladni ili voćni', 'Al cioccolato o alla frutta', 'Schoko oder Frucht'],
}

const index: Record<Lang, number | null> = { en: null, bs: 0, it: 1, de: 2, sr: 3 }

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (s: string) => string }

const LangContext = createContext<Ctx>({ lang: 'bs', setLang: () => {}, t: (s) => s })

const readLang = (): Lang => {
  const saved = localStorage.getItem('lang')
  return LANGS.some((l) => l.id === saved) ? (saved as Lang) : 'bs'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readLang)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang === 'sr' ? 'sr-Latn' : lang
  }, [lang])

  const t = (s: string) => {
    const i = index[lang]
    return i === null ? s : (rows[s]?.[i] ?? (lang === 'sr' ? rows[s]?.[0] : undefined) ?? s)
  }
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
