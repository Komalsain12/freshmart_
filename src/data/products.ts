import bananas from "@/assets/products/bananas.jpg";
import apples from "@/assets/products/apples.jpg";
import mangoes from "@/assets/products/mangoes.jpg";
import oranges from "@/assets/products/oranges.jpg";
import avocados from "@/assets/products/avocados.jpg";
import carrots from "@/assets/products/carrots.jpg";
import spinach from "@/assets/products/spinach.jpg";
import tomatoes from "@/assets/products/tomatoes.jpg";
import onions from "@/assets/products/onions.jpg";
import potatoes from "@/assets/products/potatoes.jpg";
import milk from "@/assets/products/milk.jpg";
import eggs from "@/assets/products/eggs.jpg";
import yogurt from "@/assets/products/yogurt.jpg";
import cheese from "@/assets/products/cheese.jpg";
import butter from "@/assets/products/butter.jpg";
import orangeJuice from "@/assets/products/orange-juice.jpg";
import tea from "@/assets/products/tea.jpg";
import coffee from "@/assets/products/coffee.jpg";
import water from "@/assets/products/water.jpg";
import coconutWater from "@/assets/products/coconut-water.jpg";

export const featuredProducts = [
  // FRUITS
  {
    id: "1",
    name: "Organic Bananas",
    image: bananas,
    price: 89,
    originalPrice: 109,
    rating: 4.5,
    reviewCount: 127,
    unit: "1 bunch (6-8 pieces)",
    discount: 18,
    isOrganic: true
  },
  {
    id: "2",
    name: "Fresh Apples",
    image: apples,
    price: 149,
    rating: 4.8,
    reviewCount: 89,
    unit: "1 kg",
    badge: "Best Seller"
  },
  {
    id: "3",
    name: "Sweet Mangoes",
    image: mangoes,
    price: 199,
    originalPrice: 249,
    rating: 4.6,
    reviewCount: 156,
    unit: "Per dozen",
    discount: 20
  },
  {
    id: "4",
    name: "Fresh Oranges",
    image: oranges,
    price: 129,
    rating: 4.4,
    reviewCount: 203,
    unit: "1 kg",
    isOrganic: true
  },
  {
    id: "5",
    name: "Ripe Avocados",
    image: avocados,
    price: 59,
    originalPrice: 79,
    rating: 4.6,
    reviewCount: 156,
    unit: "Each",
    discount: 25
  },

  // VEGETABLES
  {
    id: "6",
    name: "Fresh Carrots",
    image: carrots,
    price: 79,
    rating: 4.7,
    reviewCount: 78,
    unit: "Per 500g",
    badge: "Farm Fresh"
  },
  {
    id: "7",
    name: "Organic Baby Spinach",
    image: spinach,
    price: 99,
    rating: 4.4,
    reviewCount: 203,
    unit: "250g bag",
    isOrganic: true
  },
  {
    id: "8",
    name: "Fresh Tomatoes",
    image: tomatoes,
    price: 69,
    rating: 4.5,
    reviewCount: 167,
    unit: "Per 500g"
  },
  {
    id: "9",
    name: "Red Onions",
    image: onions,
    price: 49,
    rating: 4.3,
    reviewCount: 142,
    unit: "Per kg"
  },
  {
    id: "10",
    name: "Fresh Potatoes",
    image: potatoes,
    price: 39,
    rating: 4.2,
    reviewCount: 198,
    unit: "Per kg"
  },

  // DAIRY & EGGS
  {
    id: "11",
    name: "Organic Whole Milk",
    image: milk,
    price: 119,
    originalPrice: 139,
    rating: 4.5,
    reviewCount: 234,
    unit: "1 litre",
    discount: 14,
    isOrganic: true
  },
  {
    id: "12",
    name: "Fresh Farm Eggs",
    image: eggs,
    price: 159,
    rating: 4.8,
    reviewCount: 189,
    unit: "12 pieces",
    badge: "Farm Fresh"
  },
  {
    id: "13",
    name: "Greek Yogurt",
    image: yogurt,
    price: 179,
    rating: 4.7,
    reviewCount: 156,
    unit: "500g cup"
  },
  {
    id: "14",
    name: "Cheddar Cheese",
    image: cheese,
    price: 299,
    rating: 4.6,
    reviewCount: 134,
    unit: "200g block"
  },
  {
    id: "15",
    name: "Fresh Butter",
    image: butter,
    price: 189,
    rating: 4.4,
    reviewCount: 98,
    unit: "200g pack"
  },

  // BEVERAGES
  {
    id: "16",
    name: "Fresh Orange Juice",
    image: orangeJuice,
    price: 149,
    rating: 4.9,
    reviewCount: 245,
    unit: "1 litre",
    badge: "Fresh Squeezed"
  },
  {
    id: "17",
    name: "Green Tea",
    image: tea,
    price: 299,
    rating: 4.7,
    reviewCount: 167,
    unit: "100 tea bags"
  },
  {
    id: "18",
    name: "Premium Coffee Beans",
    image: coffee,
    price: 599,
    rating: 4.8,
    reviewCount: 189,
    unit: "500g pack"
  },
  {
    id: "19",
    name: "Natural Spring Water",
    image: water,
    price: 89,
    rating: 4.5,
    reviewCount: 134,
    unit: "1 litre bottle"
  },
  {
    id: "20",
    name: "Coconut Water",
    image: coconutWater,
    price: 129,
    rating: 4.6,
    reviewCount: 176,
    unit: "500ml bottle",
    badge: "Natural"
  }
];