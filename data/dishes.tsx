import { Dish } from '../types';

export const dishes: Dish[] = [
  {
    id: 1,
    name: 'Kadhai Paneer 1',
    description: 'Paneer cubes in spicy onion gravy with onions and capsicum cubes.',
    image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    mealType: 'MAIN COURSE',
    type: 'VEG',
    category: {
      id: 1,
      name: 'North Indian',
      image: 'https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png',
    },
  },
  {
    id: 2,
    name: 'Kadhai Paneer 2',
    description: 'Paneer cubes in spicy onion gravy with onions and capsicum cubes.',
    image: 'https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png',
    mealType: 'MAIN COURSE',
    type: 'VEG',
    category: {
      id: 1,
      name: 'North Indian',
      image: 'https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png',
    },
  },
];
