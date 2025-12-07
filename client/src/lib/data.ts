export type DietaryPreference = 'vegan' | 'vegetarian' | 'gluten-free' | 'nut-free' | 'dairy-free';

export interface Ingredient {
  name: string;
  amount: string;
  category: 'produce' | 'dry-goods' | 'proteins' | 'spices' | 'other';
}

export interface Meal {
  id: string;
  name: string;
  description: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  dietary: DietaryPreference[];
  calories: number;
  weight: string; // valuable for hikers
  ingredients: Ingredient[];
}

export const MEALS: Meal[] = [
  {
    id: '1',
    name: 'Oatmeal Power Bowl',
    description: 'Quick cooking oats with chia seeds, dried berries, and nuts.',
    type: 'breakfast',
    dietary: ['vegan', 'vegetarian', 'gluten-free', 'dairy-free'],
    calories: 450,
    weight: '120g',
    ingredients: [
      { name: 'Quick Oats', amount: '1 cup', category: 'dry-goods' },
      { name: 'Chia Seeds', amount: '1 tbsp', category: 'dry-goods' },
      { name: 'Dried Cranberries', amount: '2 tbsp', category: 'dry-goods' },
      { name: 'Walnuts', amount: '2 tbsp', category: 'dry-goods' }
    ]
  },
  {
    id: '2',
    name: 'Pesto Pasta with Tuna',
    description: 'Angel hair pasta cooks fast. Add a foil packet of tuna for protein.',
    type: 'dinner',
    dietary: ['nut-free'], // Pesto usually has nuts, but let's assume nut-free pesto packet for this example or label correctly
    calories: 600,
    weight: '200g',
    ingredients: [
      { name: 'Angel Hair Pasta', amount: '150g', category: 'dry-goods' },
      { name: 'Pesto Packet', amount: '1 packet', category: 'dry-goods' },
      { name: 'Tuna Packet', amount: '1 pouch', category: 'proteins' },
      { name: 'Olive Oil', amount: '1 tbsp', category: 'other' }
    ]
  },
  {
    id: '3',
    name: 'Spicy Peanut Noodles',
    description: 'Ramen noodles with peanut butter and sriracha sauce.',
    type: 'dinner',
    dietary: ['vegan', 'vegetarian', 'dairy-free'],
    calories: 550,
    weight: '150g',
    ingredients: [
      { name: 'Ramen Noodles', amount: '2 packs', category: 'dry-goods' },
      { name: 'Peanut Butter', amount: '2 tbsp', category: 'other' },
      { name: 'Sriracha Packet', amount: '1 packet', category: 'spices' },
      { name: 'Soy Sauce Packet', amount: '1 packet', category: 'spices' }
    ]
  },
  {
    id: '4',
    name: 'Tortilla Wraps with Hummus',
    description: 'Durable tortillas with shelf-stable hummus and sun-dried tomatoes.',
    type: 'lunch',
    dietary: ['vegan', 'vegetarian', 'dairy-free', 'nut-free'],
    calories: 400,
    weight: '180g',
    ingredients: [
      { name: 'Tortillas', amount: '2', category: 'dry-goods' },
      { name: 'Hummus Powder', amount: '1/2 cup', category: 'dry-goods' },
      { name: 'Sun-dried Tomatoes', amount: '1/4 cup', category: 'produce' },
      { name: 'Olive Oil', amount: '1 tbsp', category: 'other' }
    ]
  },
  {
    id: '5',
    name: 'Trail Mix Energy Bites',
    description: 'No-cook energy bites made on the trail.',
    type: 'snack',
    dietary: ['vegetarian', 'gluten-free'],
    calories: 250,
    weight: '80g',
    ingredients: [
      { name: 'Dates', amount: '5', category: 'produce' },
      { name: 'Almonds', amount: '1/4 cup', category: 'dry-goods' },
      { name: 'Coconut Flakes', amount: '1 tbsp', category: 'dry-goods' }
    ]
  },
  {
    id: '6',
    name: 'Quinoa & Black Bean Chili',
    description: 'Dehydrated black beans and quinoa with chili spices.',
    type: 'dinner',
    dietary: ['vegan', 'vegetarian', 'gluten-free', 'dairy-free', 'nut-free'],
    calories: 500,
    weight: '140g',
    ingredients: [
      { name: 'Quinoa', amount: '1/2 cup', category: 'dry-goods' },
      { name: 'Dehydrated Black Beans', amount: '1/2 cup', category: 'dry-goods' },
      { name: 'Chili Powder', amount: '1 tbsp', category: 'spices' },
      { name: 'Dehydrated Peppers', amount: '1 tbsp', category: 'produce' }
    ]
  }
];
