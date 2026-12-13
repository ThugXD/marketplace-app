// Dados de exemplo - Moçambique. Preços em Meticais (MZN).

export const CATEGORIES = [
  { id: 'all', icon: 'apps-outline' },
  { id: 'electronics', icon: 'phone-portrait-outline' },
  { id: 'fashion', icon: 'shirt-outline' },
  { id: 'home', icon: 'home-outline' },
  { id: 'vehicles', icon: 'car-outline' },
  { id: 'sports', icon: 'football-outline' },
  { id: 'books', icon: 'book-outline' },
];

export const CONDITIONS = ['new', 'used'];

export const CITIES = [
  'Maputo',
  'Matola',
  'Beira',
  'Nampula',
  'Chimoio',
  'Quelimane',
  'Tete',
  'Inhambane',
  'Xai-Xai',
  'Pemba',
  'Lichinga',
  'Nacala',
];

export const PAYMENT_METHODS = [
  { id: 'mpesa', icon: 'phone-portrait-outline' },
  { id: 'emola', icon: 'phone-portrait-outline' },
  { id: 'mkesh', icon: 'phone-portrait-outline' },
  { id: 'cash', icon: 'cash-outline' },
  { id: 'transfer', icon: 'business-outline' },
];

export const DELIVERY_FEE = 150; // MZN

// Telemóvel moçambicano: 9 dígitos a começar por 82-87 (ex.: 84 123 4567)
export const MZ_PHONE_REGEX = /^8[2-7]\d{7}$/;

export function formatPhone(phone) {
  const p = String(phone || '').replace(/\D/g, '');
  if (p.length !== 9) return phone;
  return `+258 ${p.slice(0, 2)} ${p.slice(2, 5)} ${p.slice(5)}`;
}

const img = (seed) => `https://picsum.photos/seed/${seed}/600/600`;

export const PRODUCTS = [
  {
    id: 'p1',
    title: 'Smartphone 128GB',
    description:
      'Smartphone em bom estado, 128GB de armazenamento, bateria com boa autonomia. Inclui carregador.',
    i18n: {
      en: {
        title: 'Smartphone 128GB',
        description:
          'Smartphone in good condition, 128GB storage, long-lasting battery. Charger included.',
      },
    },
    price: 12500,
    category: 'electronics',
    condition: 'used',
    location: 'Maputo, Sommerschield',
    image: img('phone1'),
    seller: { name: 'Carlos Machava', rating: 4.7, phone: '841234567' },
    createdAt: '2026-12-10',
  },
  {
    id: 'p2',
    title: 'Portátil 15" i5 8GB',
    description: 'Portátil ideal para trabalho e estudos. SSD 256GB, 8GB RAM, ecrã de 15 polegadas.',
    i18n: {
      en: {
        title: 'Laptop 15" i5 8GB',
        description: 'Great laptop for work and study. 256GB SSD, 8GB RAM, 15-inch screen.',
      },
    },
    price: 28000,
    category: 'electronics',
    condition: 'used',
    location: 'Maputo, Polana Cimento',
    image: img('laptop2'),
    seller: { name: 'Ana Sitoe', rating: 4.9, phone: '823456789' },
    createdAt: '2026-12-09',
  },
  {
    id: 'p3',
    title: 'Ténis de corrida',
    description: 'Ténis de corrida leves, tamanho 42. Nunca usados, ainda na caixa.',
    i18n: {
      en: {
        title: 'Running shoes',
        description: 'Lightweight running shoes, size 42. Never worn, still in the box.',
      },
    },
    price: 2500,
    category: 'sports',
    condition: 'new',
    location: 'Beira, Ponta Gêa',
    image: img('shoes3'),
    seller: { name: 'João Cossa', rating: 4.5, phone: '851112233' },
    createdAt: '2026-12-08',
  },
  {
    id: 'p4',
    title: 'Sofá de 3 lugares',
    description: 'Sofá confortável de 3 lugares, cor cinzenta. Óptimo estado de conservação.',
    i18n: {
      en: {
        title: '3-seater sofa',
        description: 'Comfortable 3-seater sofa in grey. Excellent condition.',
      },
    },
    price: 15000,
    category: 'home',
    condition: 'used',
    location: 'Matola, Machava',
    image: img('sofa4'),
    seller: { name: 'Marta Nhantumbo', rating: 4.2, phone: '862223344' },
    createdAt: '2026-12-07',
  },
  {
    id: 'p5',
    title: 'Camisa de capulana',
    description: 'Camisa feita à mão com tecido de capulana, tamanho M. Peça única.',
    i18n: {
      en: {
        title: 'Capulana shirt',
        description: 'Handmade shirt in capulana fabric, size M. One of a kind.',
      },
    },
    price: 1200,
    category: 'fashion',
    condition: 'new',
    location: 'Nampula',
    image: img('shirt5'),
    seller: { name: 'Paulo Muianga', rating: 4.8, phone: '873334455' },
    createdAt: '2026-12-06',
  },
  {
    id: 'p6',
    title: 'Bicicleta de montanha',
    description: 'Bicicleta aro 29, 21 velocidades, travões de disco. Revisão feita recentemente.',
    i18n: {
      en: {
        title: 'Mountain bike',
        description: '29-inch wheels, 21 speeds, disc brakes. Recently serviced.',
      },
    },
    price: 8500,
    category: 'sports',
    condition: 'used',
    location: 'Chimoio',
    image: img('bike6'),
    seller: { name: 'Rui Tembe', rating: 4.6, phone: '844445566' },
    createdAt: '2026-12-05',
  },
  {
    id: 'p7',
    title: 'Colecção de livros',
    description: 'Conjunto de 10 livros de romance e literatura moçambicana.',
    i18n: {
      en: {
        title: 'Book collection',
        description: 'Set of 10 novels and works of Mozambican literature.',
      },
    },
    price: 900,
    category: 'books',
    condition: 'used',
    location: 'Maputo, Malhangalene',
    image: img('books7'),
    seller: { name: 'Inês Mondlane', rating: 4.8, phone: '825556677' },
    createdAt: '2026-12-04',
  },
  {
    id: 'p8',
    title: 'Viatura compacta 2015',
    description: 'Viatura compacta, caixa manual, ar condicionado, documentação em dia.',
    i18n: {
      en: {
        title: 'Compact car 2015',
        description: 'Compact car, manual gearbox, air conditioning, papers up to date.',
      },
    },
    price: 450000,
    category: 'vehicles',
    condition: 'used',
    location: 'Maputo, Zimpeto',
    image: img('car8'),
    seller: { name: 'Manuel Chissano', rating: 4.3, phone: '846667788' },
    createdAt: '2026-12-03',
  },
  {
    id: 'p9',
    title: 'Auscultadores sem fio',
    description: 'Auscultadores Bluetooth com cancelamento de ruído e 30h de bateria.',
    i18n: {
      en: {
        title: 'Wireless headphones',
        description: 'Bluetooth headphones with noise cancelling and 30h battery.',
      },
    },
    price: 1800,
    category: 'electronics',
    condition: 'new',
    location: 'Quelimane',
    image: img('headphones9'),
    seller: { name: 'Sofia Langa', rating: 4.9, phone: '877778899' },
    createdAt: '2026-12-02',
  },
  {
    id: 'p10',
    title: 'Mesa de jantar',
    description: 'Mesa de jantar em madeira de chanfuta para 6 pessoas.',
    i18n: {
      en: {
        title: 'Dining table',
        description: 'Chanfuta wood dining table for 6 people.',
      },
    },
    price: 7500,
    category: 'home',
    condition: 'used',
    location: 'Inhambane',
    image: img('table10'),
    seller: { name: 'Pedro Nhaca', rating: 4.4, phone: '848889900' },
    createdAt: '2026-12-01',
  },
];

// Devolve título/descrição no idioma escolhido (os anúncios dos utilizadores ficam no original)
export function localize(product, lang) {
  const tr = product?.i18n?.[lang];
  return {
    title: tr?.title || product.title,
    description: tr?.description || product.description,
  };
}
