export interface Hairstyle {
  id: string;
  name: string;
  category: "men" | "women" | "creative";
  description: string;
  faceShapes: string[]; // suitable face shapes
  difficulty: "Жөнөкөй" | "Орто" | "Татаал"; // maintenance difficulty
  perfectWith: string; // complementary elements (like beard, highlights, etc.)
  svgKey: string; // key for the SVG renderer
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  rating: number;
  reviewsCount: number;
  specialities: string[];
  avatar: string;
  experience: string;
  genderFocus: "men" | "women" | "all";
}

export interface SalonService {
  id: string;
  name: string;
  price: number;
  duration: string;
  category: "men" | "women" | "all_gender" | "spa";
  description: string;
}

export interface Appointment {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  notes?: string;
  bookingCode: string;
}

export interface TryOnState {
  photoUrl: string | null;
  selectedHairstyleId: string | null;
  scale: number;
  positionX: number;
  positionY: number;
  rotation: number;
  colorHex: string;
  opacity: number;
  isFlipped: boolean;
}
