/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: "TECH" | "APPAREL" | "LIVING" | "OBJECTS" | "TRAVEL" | "FOOTWEAR" | "COSMETICS" | "DIGITAL ART";
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  image: string;
  dataAlt?: string;
  color?: string;
  colors?: string[];
  sizes?: string[];
  description: string;
  isNew?: boolean;
  specs?: {
    label: string;
    value: string;
    icon: string;
  }[];
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface WishlistItem {
  productId: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  streetAddress: string;
  city: string;
  zipCode: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: "confirmed" | "packed" | "transit" | "delivered";
   courier: string;
  deliveryMethod: string;
  address: string;
  date: string;
  estimatedTime: string;
}
