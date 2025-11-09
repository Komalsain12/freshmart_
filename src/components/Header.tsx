import { Search, ShoppingCart, User, MapPin, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";

const Header = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-border/40">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>Deliver to: </span>
            <span className="font-medium text-foreground">New Delhi, India</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Free delivery on orders above ₹2000</span>
            <span>•</span>
            <span>24/7 Customer Support</span>
          </div>
        </div>

        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">F</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              FreshMart
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search for groceries, brands, and more..."
                className="pl-10 h-12 border-border/60 focus:border-primary transition-colors"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex items-center gap-2"
              onClick={() => setIsWishlistOpen(true)}
            >
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">Wishlist</span>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex items-center gap-2"
              onClick={() => setIsProfileOpen(true)}
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Account</span>
            </Button>

            <Button 
              variant="ghost" 
              size="sm" 
              className="relative flex items-center gap-2"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs bg-secondary">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Import and render the sheets */}
      <UserProfile isOpen={isProfileOpen} setIsOpen={setIsProfileOpen} />
      <Wishlist isOpen={isWishlistOpen} setIsOpen={setIsWishlistOpen} />
    </header>
  );
};

// Import the components at the top of the file
import UserProfile from "./UserProfile";
import Wishlist from "./Wishlist";

export default Header;