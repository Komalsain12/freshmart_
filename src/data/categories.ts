import { Apple, Wheat, Milk, Coffee, Carrot } from "lucide-react";

export const categories = [
  {
    id: "fruits",
    icon: Apple,
    title: "Fresh Fruits",
    description: "Farm fresh seasonal fruits",
    itemCount: 156,
    color: "bg-gradient-to-br from-orange-400 to-red-500"
  },
  {
    id: "vegetables",
    icon: Carrot,
    title: "Vegetables",
    description: "Organic & locally sourced",
    itemCount: 203,
    color: "bg-gradient-to-br from-green-400 to-emerald-600"
  },
  {
    id: "dairy",
    icon: Milk,
    title: "Dairy & Eggs",
    description: "Fresh from local farms",
    itemCount: 89,
    color: "bg-gradient-to-br from-blue-400 to-indigo-600"
  },
  {
    id: "beverages",
    icon: Coffee,
    title: "Beverages",
    description: "Drinks for every taste",
    itemCount: 124,
    color: "bg-gradient-to-br from-purple-400 to-pink-600"
  }
];