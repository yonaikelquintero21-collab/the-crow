export type MenuCategory =
  | 'Sánguches & Burgers'
  | 'Combos & Platos'
  | 'Jugos & Batidos';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  image: string;
  badge?: string;
  variants?: string[];
  featured?: boolean;
}

export const THE_CROWN_INFO = {
  brand: 'The Crown',
  subtitle: 'Juguería y Sanguchería Peruana',
  address: 'Av. J.J. Elías 430 – Ica, Perú',
  postalCode: '11000',
  phoneDisplay: '906 973 800',
  phoneFull: '+51 906 973 800',
  whatsappNumber: '51906973800',
  whatsappUrl: 'https://wa.me/51906973800',
  email: 'the.crown.ica.rest@gmail.com',
  instagramHandle: '@thecrownica',
  instagramUrl: 'https://www.instagram.com/thecrownica',
  tiktokHandle: '@the.crown.ica',
  tiktokUrl: 'https://www.tiktok.com/@the.crown.ica',
  facebookUrl: 'https://www.facebook.com/icathecrown/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+J.J.+Elias+430+Ica+Peru',
  hours: [
    {
      days: 'Lunes a Sábado',
      morning: '7:30 a.m. – 1:00 p.m.',
      evening: '5:30 p.m. – 10:30 p.m.',
    },
    {
      days: 'Domingos',
      morning: '8:00 a.m. – 12:30 p.m.',
      evening: '5:30 p.m. – 9:30 p.m.',
    },
  ],
  services: ['Consumo en local', 'Para llevar', 'Delivery en Ica'],
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'royal-gourmet',
    name: 'Royal Gourmet',
    category: 'Sánguches & Burgers',
    description:
      'Carne artesanal a la plancha, huevo frito con yema suave, queso derretido, jamón dorado, vegetales frescos y cremas de la casa en pan brioche.',
    image: '/images/royal-gourmet.jpg',
    badge: 'Especialidad',
    featured: true,
    variants: ['Clásica', 'Con Papas Doradas'],
  },
  {
    id: 'doble-carne',
    name: 'Doble Carne Royal',
    category: 'Sánguches & Burgers',
    description:
      'Doble porción de carne jugosa, doble queso fundido, huevo a la plancha y jamón en pan brioche sellado.',
    image: '/images/doble-carne.jpg',
    badge: 'Favorito',
    featured: true,
    variants: ['Solo Sánguche', 'En Combo con Papas'],
  },
  {
    id: 'cheeseburger-clasica',
    name: 'Cheeseburger Clásica',
    category: 'Sánguches & Burgers',
    description:
      'Hamburguesa clásica de carne a la parrilla con queso cheddar fundido, lechuga crocante, tomate fresco y salsa especial.',
    image: '/images/royal-gourmet.jpg',
    variants: ['Clásica', 'Con Papas'],
  },
  {
    id: 'masa-madre-pollo-durazno',
    name: 'Masa Madre, Pollo y Durazno',
    category: 'Sánguches & Burgers',
    description:
      'Pan artesanal de masa madre tostado, filete de pollo jugoso, láminas de durazno caramelizado y hojas frescas.',
    image: '/images/triple-peruano.jpg',
    badge: 'Artesanal',
  },
  {
    id: 'pollo-deshilachado-kids',
    name: 'Pollo Deshilachado Kids',
    category: 'Sánguches & Burgers',
    description:
      'Suave pollo deshilachado sazonado en pan blandito, pensado especialmente para los más pequeños de la casa.',
    image: '/images/triple-peruano.jpg',
    badge: 'Kids',
  },
  {
    id: 'triple-peruano',
    name: 'Triple Peruano Clásico',
    category: 'Sánguches & Burgers',
    description:
      'Tres capas de pan de molde sin corteza rellenas de palta cremosa, huevo duro, tomate fresco y pollo deshilachado.',
    image: '/images/triple-peruano.jpg',
    badge: 'Tradición',
    variants: ['Clásico (Palta, Huevo, Tomate)', 'Con Pollo Deshilachado'],
  },
  {
    id: 'combo-real',
    name: 'Combo Real: Sánguche + Papas + Jugo',
    category: 'Combos & Platos',
    description:
      'Nuestro trío estrella para desayunar o cenar: elige tu sánguche o burger favorito acompañado de papas doradas y jugo natural del día.',
    image: '/images/hero-royal.jpg',
    badge: 'Más Pedido',
    featured: true,
    variants: ['Con Royal Gourmet', 'Con Cheeseburger', 'Con Triple'],
  },
  {
    id: 'pollo-crocante',
    name: 'Pollo Crocante y Papas Doradas',
    category: 'Combos & Platos',
    description:
      'Trozos de pollo extra crocantes por fuera y jugosos por dentro, servidos con abundante porción de papas doradas y cremas peruanas.',
    image: '/images/pollo-crocante.jpg',
    badge: 'Crujiente',
    featured: true,
    variants: ['Porción Personal', 'Para Compartir'],
  },
  {
    id: 'papas-doradas',
    name: 'Papas Fritas Doradas',
    category: 'Combos & Platos',
    description:
      'Papas doradas al instante, crocantes y servidas con nuestras salsas tradicionales: ají de la casa, tártara y golf.',
    image: '/images/pollo-crocante.jpg',
    variants: ['Mediana', 'Familiar'],
  },
  {
    id: 'jugo-natural',
    name: 'Jugos Naturales al Instante',
    category: 'Jugos & Batidos',
    description:
      'Preparados al momento con fruta fresca seleccionada de Ica y el sur peruano. Sin preservantes, pura energía natural.',
    image: '/images/batido-cremoso.jpg',
    badge: '100% Fruta',
    variants: ['Mango', 'Fresa', 'Papaya', 'Maracuyá', 'Surtido de la Casa'],
  },
  {
    id: 'batido-cremoso',
    name: 'Batidos Cremosos',
    category: 'Jugos & Batidos',
    description:
      'Textura suave y refrescante batida con leche fresca y fruta natural. Ideales para acompañar tu sánguche por la mañana o noche.',
    image: '/images/batido-cremoso.jpg',
    variants: ['Fresa con Leche', 'Lúcuma Especial', 'Plátano con Leche'],
  },
];

export const ORDER_PREFERENCES = [
  'Todas las cremas',
  'Ají de la casa aparte',
  'Sin cebolla',
  'Jugo sin azúcar',
  'Poco hielo',
  'Papas bien doradas',
];
