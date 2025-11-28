import { Shop, MenuItem } from './types';

export const KERALA_LOCATIONS = [
  { name: 'Kochi', lat: 9.9312, lng: 76.2673 },
  { name: 'Thiruvananthapuram', lat: 8.5241, lng: 76.9366 },
  { name: 'Kozhikode', lat: 11.2588, lng: 75.7804 },
];

export const MOCK_MENU_ITEMS: MenuItem[] = [
  { id: 'm1', name: 'Pazhampori (Banana Fry)', type: 'snack', category: 'fried', price: 15, isAvailable: true, isHot: true, description: 'Golden fried sweet banana fritters.' },
  { id: 'm2', name: 'Parippuvada', type: 'snack', category: 'fried', price: 12, isAvailable: true, isHot: false, description: 'Crunchy lentil fritters with spice.' },
  { id: 'm3', name: 'Uzhunnuvada', type: 'snack', category: 'fried', price: 12, isAvailable: false, isHot: false, description: 'Fluffy donut-shaped lentil snack.' },
  { id: 'm4', name: 'Sulaimani', type: 'drink', category: 'hot-drink', price: 10, isAvailable: true, isHot: true, description: 'Black tea with lemon and spices.' },
  { id: 'm5', name: 'Masala Chai', type: 'drink', category: 'hot-drink', price: 15, isAvailable: true, isHot: true, description: 'Strong tea with ginger and cardamom.' },
  { id: 'm6', name: 'Neyyappam', type: 'snack', category: 'fried', price: 20, isAvailable: true, isHot: false, description: 'Rice and jaggery fried sweet cake.' },
  { id: 'm7', name: 'Beef Cutlet', type: 'snack', category: 'fried', price: 18, isAvailable: false, isHot: false, description: 'Spicy minced beef patty, breaded and fried.' },
  { id: 'm8', name: 'Ela Ada', type: 'snack', category: 'steamed', price: 25, isAvailable: true, isHot: true, description: 'Steamed rice parcel with coconut and jaggery.' },
  { id: 'm9', name: 'Sukiyan', type: 'snack', category: 'fried', price: 12, isAvailable: true, isHot: false, description: 'Sweet mung bean balls fried in batter.' },
  { id: 'm10', name: 'Kappa Biriyani', type: 'meal', category: 'heavy', price: 90, isAvailable: true, isHot: true, description: 'Mashed tapioca mixed with spicy meat curry.' },
];

export const MOCK_SHOPS: Shop[] = [
  {
    id: 's1',
    name: "Chettan's Thattukada",
    locationName: "Marine Drive, Kochi",
    coordinates: { lat: 9.9774, lng: 76.2790 },
    rating: 4.8,
    image: "https://picsum.photos/seed/shop1/600/400",
    isOpen: true,
    ownerId: 'o1',
    description: "Famous for spicy beef cutlets and steaming hot Sulaimani.",
    menu: JSON.parse(JSON.stringify(MOCK_MENU_ITEMS)), // Deep copy for independence
  },
  {
    id: 's2',
    name: "Malabar Tea House",
    locationName: "Mananchira, Kozhikode",
    coordinates: { lat: 11.2546, lng: 75.7760 },
    rating: 4.5,
    image: "https://picsum.photos/seed/shop2/600/400",
    isOpen: true,
    ownerId: 'o2',
    description: "Authentic Malabar snacks and Dum Chai.",
    menu: JSON.parse(JSON.stringify(MOCK_MENU_ITEMS.map(i => ({...i, isAvailable: i.id !== 'm7'})))), 
  },
  {
    id: 's3',
    name: "Travancore Tastes",
    locationName: "Palayam, Thiruvananthapuram",
    coordinates: { lat: 8.5065, lng: 76.9537 },
    rating: 4.2,
    image: "https://picsum.photos/seed/shop3/600/400",
    isOpen: true,
    ownerId: 'o3',
    description: "Best spot for evening snacks and politics.",
    menu: JSON.parse(JSON.stringify(MOCK_MENU_ITEMS.map(i => ({...i, isHot: false})))),
  }
];

export const APP_NAME = "ChaiFinder";
export const TAGLINE = "Your Local Tea Shop & Menu Companion";
