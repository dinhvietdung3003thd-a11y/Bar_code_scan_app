export type ProductType = {
  id: number;
  brand: string;
  name: string;
  price: number;
  image: string;
};

export const products: ProductType[] = [
  {
    id: 1,
    brand: "Lauren's",
    name: 'Orange Juice',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    brand: "Baskin's",
    name: 'Skimmed Milk',
    price: 129,
    image:
      'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    brand: "Marley’s",
    name: 'Aloe Vera Lotion',
    price: 1249,
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80',
  },
];