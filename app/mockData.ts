const dishes = [
  {
    id: 1,
    name: "Paneer Tikka",
    description: "Char-grilled cottage cheese with spices.",
    type: "VEG" as const,
    mealType: "Starter",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 2,
    name: "Chicken Tikka",
    description: "Juicy chicken marinated in tandoori spices.",
    type: "NON-VEG" as const,
    mealType: "Starter",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 3,
    name: "Hara Bhara Kabab",
    description: "Spinach and pea cutlets shallow fried.",
    type: "VEG" as const,
    mealType: "Starter",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 4,
    name: "Mutton Seekh Kabab",
    description: "Minced lamb skewers grilled to perfection.",
    type: "NON-VEG" as const,
    mealType: "Starter",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 5,
    name: "Veg Spring Roll",
    description: "Crispy rolls stuffed with vegetables.",
    type: "VEG" as const,
    mealType: "Starter",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 6,
    name: "Fish Amritsari",
    description: "Crisp fried fish with tangy spices.",
    type: "NON-VEG" as const,
    mealType: "Starter",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 7,
    name: "Dahi Ke Kabab",
    description: "Hung curd patties flavored with spices.",
    type: "VEG" as const,
    mealType: "Starter",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },


  {
    id: 8,
    name: "Paneer Butter Masala",
    description: "Cottage cheese in buttery tomato gravy.",
    type: "VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 9,
    name: "Butter Chicken",
    description: "Chicken simmered in creamy tomato gravy.",
    type: "NON-VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 10,
    name: "Dal Makhani",
    description: "Black lentils slow-cooked with cream.",
    type: "VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 11,
    name: "Rogan Josh",
    description: "Tender lamb curry from Kashmir.",
    type: "NON-VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 12,
    name: "Chole Bhature",
    description: "Chickpea curry served with fried bread.",
    type: "VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 13,
    name: "Mutton Curry",
    description: "Spicy and flavorful goat curry.",
    type: "NON-VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 14,
    name: "Veg Biryani",
    description: "Fragrant basmati rice cooked with vegetables.",
    type: "VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 15,
    name: "Chicken Biryani",
    description: "Aromatic basmati rice with marinated chicken.",
    type: "NON-VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 16,
    name: "Palak Paneer",
    description: "Spinach gravy with cottage cheese cubes.",
    type: "VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 17,
    name: "Egg Curry",
    description: "Boiled eggs simmered in spiced gravy.",
    type: "NON-VEG" as const,
    mealType: "Main Course",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },

  {
    id: 18,
    name: "Gulab Jamun",
    description: "Milk-solid dumplings soaked in syrup.",
    type: "VEG" as const,
    mealType: "Dessert",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 19,
    name: "Rasgulla",
    description: "Cottage cheese balls in sugar syrup.",
    type: "VEG" as const,
    mealType: "Dessert",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 20,
    name: "Chicken Phirni",
    description: "Rice pudding infused with chicken (Awadhi style).",
    type: "NON-VEG" as const,
    mealType: "Dessert",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 21,
    name: "Kheer",
    description: "Rice pudding with saffron and dry fruits.",
    type: "VEG" as const,
    mealType: "Dessert",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 22,
    name: "Ice Cream Falooda",
    description: "Ice cream served with vermicelli and syrup.",
    type: "VEG" as const,
    mealType: "Dessert",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },

  {
    id: 23,
    name: "Jeera Rice",
    description: "Basmati rice tempered with cumin seeds.",
    type: "VEG" as const,
    mealType: "Sides",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 24,
    name: "Boiled Egg Masala",
    description: "Spiced boiled eggs served as a side dish.",
    type: "NON-VEG" as const,
    mealType: "Sides",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 25,
    name: "Tandoori Roti",
    description: "Whole wheat bread cooked in tandoor.",
    type: "VEG" as const,
    mealType: "Sides",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 26,
    name: "Green Salad",
    description: "Fresh salad with cucumber, tomato, onion.",
    type: "VEG" as const,
    mealType: "Sides",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
  {
    id: 27,
    name: "Fish Fry (Side)",
    description: "Crispy shallow-fried fish fillet.",
    type: "NON-VEG" as const,
    mealType: "Sides",
    category: {
      image:
        "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    },
  },
];

const ingredients: Record<number, { name: string; quantity: string }[]> = {
  1: [
    { name: "Cauliflower", quantity: "01 Pc" },
    { name: "Mustard oil", quantity: "1/2 litres" },
    { name: "Tomato", quantity: "01 Pc" },
  ],
  2: [
    { name: "Paneer", quantity: "200g" },
    { name: "Spices", quantity: "As needed" },
    { name: "Yogurt", quantity: "100ml" },
  ],
  3: [
    { name: "Chicken", quantity: "500g" },
    { name: "Yogurt", quantity: "200ml" },
    { name: "Spices", quantity: "As needed" },
  ],
  4: [
    { name: "Lentils", quantity: "200g" },
    { name: "Butter", quantity: "100g" },
    { name: "Cream", quantity: "50ml" },
  ],
  5: [
    { name: "Cabbage", quantity: "1 Pc" },
    { name: "Spices", quantity: "As needed" },
    { name: "Oil", quantity: "2 tbsp" },
  ],
  6: [
    { name: "Milk Solids", quantity: "300g" },
    { name: "Sugar Syrup", quantity: "200ml" },
  ],
  7: [
    { name: "Yogurt", quantity: "250g" },
    { name: "Cucumber", quantity: "1 Pc" },
    { name: "Spices", quantity: "As needed" },
  ],
};

export default dishes;
export { ingredients };
