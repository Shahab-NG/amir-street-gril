export interface FeaturedBurger {
  id: number
  name: string
  tagline: string
  price: number
  image: string
  accentFrom: string
  accentTo: string
}

export interface BurgerProduct {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  badge?: string
}

export interface MenuItem {
  id: number
  name: string
  description: string
  price: number
}

export interface SauceProduct {
  id: number
  name: string
  price: number
  image: string
}

export interface Testimonial {
  id: number
  name: string
  location: string
  avatar: string
  text: string
}

export const featuredBurgers: FeaturedBurger[] = [
  {
    id: 1,
    name: 'Spicy Buffalo',
    tagline: 'Feurig scharf – ein Erlebnis für echte Chili-Fans!',
    price: 3.99,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=480&h=480&q=85&fit=crop',
    accentFrom: 'from-red-500',
    accentTo: 'to-orange-500',
  },
  {
    id: 2,
    name: 'Sunset BBQ Bliss',
    tagline: 'Rauchig, saftig und einfach unwiderstehlich.',
    price: 5.49,
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?w=480&h=480&q=85&fit=crop',
    accentFrom: 'from-amber-500',
    accentTo: 'to-red-600',
  },
  {
    id: 3,
    name: 'Hawaiian Luau',
    tagline: 'Tropischer Genuss mit Ananas und cremigem Dressing.',
    price: 4.69,
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=480&h=480&q=85&fit=crop',
    accentFrom: 'from-yellow-400',
    accentTo: 'to-orange-500',
  },
]

export const burgerProducts: BurgerProduct[] = [
  {
    id: 1,
    name: 'Bacon Deluxe Burger',
    price: 12.0,
    image:
      'https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=500&h=500&q=85&fit=crop',
  },
  {
    id: 2,
    name: 'Triple Cheese Burger',
    price: 10.0,
    image:
      'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&h=500&q=85&fit=crop',
  },
  {
    id: 3,
    name: 'Crispy Chicken Burger',
    price: 9.5,
    image:
      'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&h=500&q=85&fit=crop',
  },
  {
    id: 4,
    name: 'Jalapeño Pepper Burger',
    price: 7.5,
    originalPrice: 10.3,
    image:
      'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&h=500&q=85&fit=crop',
    badge: '-27%',
  },
  {
    id: 5,
    name: 'BBQ Bacon Burger',
    price: 11.0,
    image:
      'https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=500&h=500&q=85&fit=crop',
  },
  {
    id: 6,
    name: 'Spicy Ranch Burger',
    price: 13.0,
    image:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500&h=500&q=85&fit=crop',
  },
]

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Klassisches Cheeseburger-Menü',
    description: 'Mit Pommes und Softdrink nach Wahl.',
    price: 2.25,
  },
  {
    id: 2,
    name: 'Chicken Nuggets Menü',
    description: 'Knusprig und saftig, der Klassiker schlechthin.',
    price: 3.45,
  },
  {
    id: 3,
    name: 'Vegetarischer Frischesalat',
    description: 'Bunt, gesund und voller frischer Aromen.',
    price: 0.9,
  },
  {
    id: 4,
    name: 'Gegrillter Chicken Caesar Wrap',
    description: 'Aromatisch und sättigend, perfekt für unterwegs.',
    price: 7.99,
  },
  {
    id: 5,
    name: 'Fischfilet-Sandwich',
    description: 'Zartes Fischfilet im goldbraunen Brötchen.',
    price: 2.15,
  },
]

export const sauceProducts: SauceProduct[] = [
  {
    id: 1,
    name: 'Spicy Knoblauch-Aioli',
    price: 1.0,
    image:
      'https://images.unsplash.com/photo-1598511757337-fe2cafc31ba0?w=400&h=400&q=80&fit=crop',
  },
  {
    id: 2,
    name: 'Geröstete Tomaten-Salsa',
    price: 2.5,
    image:
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=400&q=80&fit=crop',
  },
  {
    id: 3,
    name: 'Honig-Senf-Dip',
    price: 0.75,
    image:
      'https://images.unsplash.com/photo-1608889476518-738c9b1dcb40?w=400&h=400&q=80&fit=crop',
  },
  {
    id: 4,
    name: 'Süß-Saure Chilisauce',
    price: 1.75,
    image:
      'https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=400&h=400&q=80&fit=crop',
  },
]

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Marina S.',
    location: 'Berlin',
    avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    text:
      'Die Burger hier sind einfach unschlagbar! Blitzschneller Service und Top-Qualität bei jedem Besuch. Ich komme immer wieder gerne!',
  },
  {
    id: 2,
    name: 'Thomas K.',
    location: 'Hamburg',
    avatar: 'https://randomuser.me/api/portraits/men/55.jpg',
    text:
      'Beste Fast-Food-Erfahrung in Deutschland! Immer frische Zutaten und unglaublich leckere Burger. Absolut empfehlenswert!',
  },
  {
    id: 3,
    name: 'Julia W.',
    location: 'München',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    text:
      'Endlich ein Fast-Food-Restaurant, das wirklich auf Qualität setzt. Der Spicy Buffalo ist mein absoluter Favorit!',
  },
]
