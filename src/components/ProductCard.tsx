import { Plus, Minus, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  unit: string;
  discount?: number;
  badge?: string;
  isOrganic?: boolean;
}

const ProductCard = ({
  id,
  name,
  image,
  price,
  originalPrice,
  rating,
  reviewCount,
  unit,
  discount,
  badge,
  isOrganic
}: ProductCardProps) => {
  const [isWishlist, setIsWishlist] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      price,
      image,
      unit
    });
  };

  return (
    <div className="group relative bg-card rounded-xl shadow-card hover:shadow-hover transition-all duration-300 overflow-hidden border border-border/40">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted/30">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {discount && (
            <Badge className="bg-destructive text-destructive-foreground text-xs">
              {discount}% OFF
            </Badge>
          )}
          {badge && (
            <Badge variant="secondary" className="text-xs">
              {badge}
            </Badge>
          )}
          {isOrganic && (
            <Badge className="bg-success text-success-foreground text-xs">
              Organic
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="sm"
          className={`absolute top-3 right-3 h-8 w-8 p-0 bg-background/80 backdrop-blur hover:bg-background ${
            isWishlist ? 'text-destructive' : 'text-muted-foreground'
          }`}
          onClick={() => setIsWishlist(!isWishlist)}
        >
          <Heart className={`h-4 w-4 ${isWishlist ? 'fill-current' : ''}`} />
        </Button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-accent text-accent" />
          <span className="text-sm font-medium">{rating}</span>
          <span className="text-xs text-muted-foreground">({reviewCount})</span>
        </div>

        {/* Product Name */}
        <h3 className="font-medium text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {name}
        </h3>

        {/* Unit */}
        <p className="text-sm text-muted-foreground">{unit}</p>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            ₹{price.toFixed(0)}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{originalPrice.toFixed(0)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <Button
          onClick={handleAddToCart}
          className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;