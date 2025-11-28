export type UserRole = 'user' | 'owner' | null;

export interface MenuItem {
  id: string;
  name: string;
  type: 'snack' | 'drink' | 'meal';
  category: 'fried' | 'steamed' | 'baked' | 'hot-drink' | 'cool-drink' | 'heavy';
  price: number;
  isAvailable: boolean;
  isHot: boolean; // "Fresh/Hot Now"
  description: string;
}

export interface Shop {
  id: string;
  name: string;
  locationName: string; // e.g., "Kaloor, Kochi"
  coordinates: { lat: number; lng: number };
  rating: number;
  image: string;
  isOpen: boolean;
  menu: MenuItem[];
  ownerId: string;
  description: string;
  // New fields for registration
  fssaiLicense?: string;
  ownerName?: string;
  contactNumber?: string;
}

export interface User {
  id: string;
  name: string;
  phoneNumber?: string;
  role: 'user';
  preferences: string[];
}

export interface Owner {
  id: string;
  name: string;
  email: string;
  role: 'owner';
  shopId: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
