import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { toast } from "@/hooks/use-toast";

interface WishlistProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  unit: string;
  discount?: number;
}

const Wishlist = ({ isOpen, setIsOpen }: WishlistProps) => {
  const { addToCart } = useCart();
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
    {
      id: "1",
      name: "Fresh Strawberries",
      price: 180,
      image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6",
      unit: "250g",
      discount: 15,
    },
    {
      id: "2",
      name: "Organic Tomatoes",
      price: 60,
      image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337",
      unit: "500g",
    },
  ]);

  const removeFromWishlist = (id: string) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
    toast({
      title: "Removed from wishlist",
      description: "Item has been removed from your wishlist.",
    });
  };

  const moveToCart = (item: WishlistItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      unit: item.unit,
    });
    removeFromWishlist(item.id);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-destructive fill-destructive" />
            My Wishlist
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-muted-foreground">Your wishlist is empty</p>
              <p className="text-sm text-muted-foreground mt-2">
                Add items you love to save them for later
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="border border-border rounded-lg p-4 hover:shadow-card transition-shadow"
                >
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.unit}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="font-bold text-primary">₹{item.price}</span>
                        {item.discount && (
                          <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded">
                            {item.discount}% OFF
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                    <Button
                      onClick={() => moveToCart(item)}
                      className="flex-1 bg-primary hover:bg-primary/90"
                      size="sm"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button
                      onClick={() => removeFromWishlist(item.id)}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Wishlist;
