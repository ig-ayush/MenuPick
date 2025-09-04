export type MealType = 'STARTER' | 'MAIN COURSE' | 'DESSERT' | 'SIDES';
export type DishType = 'VEG' | 'NON-VEG';

export interface Dish {
  id: number;
  name: string;
  description: string;
  image?: string | null;
  mealType: MealType;
  type: DishType;
  category: {
    id: number;
    name: string;
    image?: string;
  };
}
