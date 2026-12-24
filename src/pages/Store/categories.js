const names = {
  all: "All Products",
  hot: "Hot Collection",
  tshirts: "T-Shirts",
  pants: "Pants",
  bottles: "Bottles",
  bags: "Bags",
  hoodies: "Hoodies",
  supplements: "Supplements",
  equipments: "Equipments",
  gymwears: "Gym-Wears",
};

// Falls back to the raw name for categories added to the database later
export const categoryName = (category) => names[category] || category;
