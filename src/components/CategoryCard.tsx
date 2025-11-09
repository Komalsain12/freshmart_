import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  itemCount: number;
  color: string;
}

const CategoryCard = ({ icon: Icon, title, description, itemCount, color }: CategoryCardProps) => {
  return (
    <div className="group cursor-pointer">
      <div className={`relative overflow-hidden rounded-xl p-6 ${color} transition-all duration-300 hover:scale-105 hover:shadow-hover`}>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <Icon className="h-8 w-8 text-white" />
            <h3 className="font-semibold text-white text-lg">{title}</h3>
            <p className="text-white/90 text-sm">{description}</p>
            <p className="text-white/80 text-xs">{itemCount} items</p>
          </div>
          <div className="opacity-20 group-hover:opacity-30 transition-opacity">
            <Icon className="h-20 w-20 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;