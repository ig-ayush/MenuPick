const dishes = [
  { id: 1, name: 'Fried Avocado Tacos', description: 'Panco fried avocado, Mayo, panco fried avocado...', type: 'VEG' as const, mealType: 'Starter', category: { image: 'https://via.placeholder.com/100' } },
  { id: 2, name: 'Paneer Tikka', description: 'Grilled paneer with spices.', type: 'VEG' as const, mealType: 'Starter', category: { image: 'https://via.placeholder.com/100' } },
  { id: 3, name: 'Tandoori Chicken', description: 'North Indian Tandoori Chicken is a dish made from chicken marinated...', type: 'NON-VEG' as const, mealType: 'Main Course', category: { image: 'https://via.placeholder.com/100' } },
  { id: 4, name: 'Dal Makhani', description: 'Dal makhani is an Indian dish originating...', type: 'VEG' as const, mealType: 'Main Course', category: { image: 'https://via.placeholder.com/100' } },
  { id: 5, name: 'Cabbage Curry', description: 'Cabbage prepared with spices...', type: 'VEG' as const, mealType: 'Main Course', category: { image: 'https://via.placeholder.com/100' } },
  { id: 6, name: 'Gulab Jamun', description: 'Sweet milk-based dessert.', type: 'VEG' as const, mealType: 'Dessert', category: { image: 'https://via.placeholder.com/100' } },
  { id: 7, name: 'Raita', description: 'Yogurt side dish with spices.', type: 'VEG' as const, mealType: 'Sides', category: { image: 'https://via.placeholder.com/100' } },
];

const ingredients: Record<number, { name: string; quantity: string }[]> = {
  1: [{ name: 'Cauliflower', quantity: '01 Pc' }, { name: 'Mustard oil', quantity: '1/2 litres' }, { name: 'Tomato', quantity: '01 Pc' }],
  2: [{ name: 'Paneer', quantity: '200g' }, { name: 'Spices', quantity: 'As needed' }, { name: 'Yogurt', quantity: '100ml' }],
  3: [{ name: 'Chicken', quantity: '500g' }, { name: 'Yogurt', quantity: '200ml' }, { name: 'Spices', quantity: 'As needed' }],
  4: [{ name: 'Lentils', quantity: '200g' }, { name: 'Butter', quantity: '100g' }, { name: 'Cream', quantity: '50ml' }],
  5: [{ name: 'Cabbage', quantity: '1 Pc' }, { name: 'Spices', quantity: 'As needed' }, { name: 'Oil', quantity: '2 tbsp' }],
  6: [{ name: 'Milk Solids', quantity: '300g' }, { name: 'Sugar Syrup', quantity: '200ml' }],
  7: [{ name: 'Yogurt', quantity: '250g' }, { name: 'Cucumber', quantity: '1 Pc' }, { name: 'Spices', quantity: 'As needed' }],
};

export default dishes;
export { ingredients };