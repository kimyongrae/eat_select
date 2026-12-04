"use strict";

// FAOSTAT, Cost and Affordability of a Healthy Diet (CoAHD), national LCU/person/day.
// Source: https://www.fao.org/faostat/en/#data/CAHD
// The two basket totals are from 2021 and 2024. All six food groups are from 2021.
const foodBudgets = {
  KR: { basket2021: 5333.4, basket2024: 6188.92, staples: 475.17, animal: 1376.79, pulses: 480.42, vegetables: 1561.32, fruit: 1336.28, oils: 103.42 },
  JP: { basket2021: 654.5, basket2024: 774.44, staples: 160.72, animal: 111.24, pulses: 58.06, vegetables: 171.55, fruit: 142.28, oils: 10.65 },
  US: { basket2021: 2.36, basket2024: 2.79, staples: 0.29, animal: 0.56, pulses: 0.17, vegetables: 0.74, fruit: 0.53, oils: 0.06 },
  GB: { basket2021: 1.4, basket2024: 1.82, staples: 0.11, animal: 0.34, pulses: 0.17, vegetables: 0.32, fruit: 0.42, oils: 0.04 },
  CA: { basket2021: 4.37, basket2024: 5.29, staples: 0.49, animal: 1.19, pulses: 0.39, vegetables: 1.09, fruit: 1.13, oils: 0.09 },
  AU: { basket2021: 3.93, basket2024: 4.61, staples: 0.38, animal: 0.75, pulses: 0.4, vegetables: 1.09, fruit: 1.18, oils: 0.13 },
  CH: { basket2021: 3.28, basket2024: 3.5, staples: 0.29, animal: 0.78, pulses: 0.42, vegetables: 0.86, fruit: 0.78, oils: 0.13 },
  DE: { basket2021: 2.3, basket2024: 2.96, staples: 0.22, animal: 0.49, pulses: 0.24, vegetables: 0.64, fruit: 0.66, oils: 0.05 },
  AT: { basket2021: 1.82, basket2024: 2.3, staples: 0.2, animal: 0.41, pulses: 0.08, vegetables: 0.54, fruit: 0.54, oils: 0.05 },
  ES: { basket2021: 1.93, basket2024: 2.49, staples: 0.21, animal: 0.45, pulses: 0.15, vegetables: 0.52, fruit: 0.55, oils: 0.05 },
  FR: { basket2021: 2.35, basket2024: 2.87, staples: 0.23, animal: 0.45, pulses: 0.21, vegetables: 0.73, fruit: 0.68, oils: 0.05 },
  BE: { basket2021: 1.81, basket2024: 2.28, staples: 0.18, animal: 0.42, pulses: 0.08, vegetables: 0.5, fruit: 0.59, oils: 0.04 },
  PT: { basket2021: 1.83, basket2024: 2.33, staples: 0.21, animal: 0.45, pulses: 0.22, vegetables: 0.5, fruit: 0.38, oils: 0.06 },
  BR: { basket2021: 9.72, basket2024: 11.85, staples: 1.57, animal: 2.09, pulses: 2.38, vegetables: 1.69, fruit: 1.65, oils: 0.33 },
  MX: { basket2021: 36.7, basket2024: 47.7, staples: 5.72, animal: 9.45, pulses: 4.93, vegetables: 8.82, fruit: 6.35, oils: 1.43 }
};

const foodGroups = {
  staples: ["Spaghetti", "Arborio rice", "Cooked rice", "Flour", "Panko", "Precooked udon", "Small tortillas", "Medium tortillas", "Potatoes", "Bread", "Penne", "Yakisoba noodles", "Rice cakes"],
  animal: ["Parmesan", "Eggs", "Pork loin cutlets", "Melting cheese", "Milk", "Shrimp", "Chourico"],
  vegetables: ["Crushed tomatoes", "Garlic", "Button mushrooms", "Onion", "Carrot", "Spinach", "Ripe kimchi", "Scallion", "Cabbage", "Tomatoes", "Bell pepper", "Frozen peas", "Kale"],
  fruit: ["Limes", "Lemon juice"],
  pulses: ["Cooked black beans", "Dry red lentils", "Cooked chickpeas"],
  oils: ["Olive oil", "Butter", "Sesame oil", "Cooking oil", "Frying oil"]
};
const ingredientGroup = new Map(Object.entries(foodGroups).flatMap(([group, keys]) => keys.map(key => [key, group])));

// Use the 2021 food-group mix at each country's 2024 basket cost.
// The German basket anchors our illustrative EUR recipe costs; sauces and other
// unclassified foods use the whole-basket ratio. The result is in the market's currency.
function localRecipeCost(dish, market) {
  const local = foodBudgets[market];
  const base = foodBudgets.DE;
  const basketRatio = local.basket2024 / base.basket2024;
  let total = 0;
  for (const [ingredient, , , baseCost] of dish.ingredients) {
    const group = ingredientGroup.get(ingredient);
    const mixRatio = group ? (local[group] / local.basket2021) / (base[group] / base.basket2021) : 1;
    total += baseCost * basketRatio * mixRatio;
  }
  return total;
}
