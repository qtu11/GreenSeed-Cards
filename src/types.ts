export type LayerType = 'text' | 'image' | 'shape';

export interface CardLayer {
  id: string;
  type: LayerType;
  content: string; // text content, image URL, or shape name/SVG path
  x: number;       // relative X position (0 - 100)
  y: number;       // relative Y position (0 - 100)
  width: number;   // relative width (0 - 100)
  height: number;  // relative height (0 - 100)
  color?: string;  // hex or tailwind class
  fontSize?: number; // px equivalent inside editor
  fontFamily?: string;
  fontWeight?: string;
  align?: 'left' | 'center' | 'right';
  rotation?: number; // degrees (0 - 360)
  opacity?: number;  // 0 - 1
  zIndex: number;
}

export type PaperFormat = 'A4' | 'A5' | 'A6' | 'Square' | 'Folded' | 'Bookmark' | 'GiftTag' | 'Postcard';

export interface CardDesign {
  id: string;
  userId: string;
  name: string;
  layers: CardLayer[];
  paperFormat: PaperFormat;
  backgroundColor: string;
  paperMaterial?: string; // 'sugarcane' | 'cotton' | 'kraft'
  previewUrl: string;
  createdAt: string;
}

export interface CardTemplate {
  id: string;
  name: string;
  category: 'Wedding' | 'Thank You' | 'Birthday' | 'Business' | 'Eco Story' | 'Seasonal';
  layers: CardLayer[];
  backgroundColor: string;
  thumbnail: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  designId: string;
  designName: string;
  quantity: number;
  paperType: string; // 'wildflower' | 'herb' | 'marigold' | 'lavender' | 'mustard' | 'microgreens' | 'chili'
  paperMaterial?: string; // 'sugarcane' | 'cotton' | 'kraft'
  shippingAddress: string;
  paymentMethod: string; // 'momo' | 'vnpay' | 'stripe'
  paymentStatus: 'Pending' | 'Paid' | 'Failed';
  trackingStatus: 'Pending' | 'Printing' | 'Shipping' | 'Delivered';
  total: number;
  createdAt: string;
  designPreviewUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar: string;
  role: 'user' | 'admin';
}
