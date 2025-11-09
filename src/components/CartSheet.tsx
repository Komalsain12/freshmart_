import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/contexts/CartContext";
import { Minus, Plus, Trash2, MapPin, CreditCard } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import OrderTracking from "./OrderTracking";

export const CartSheet = () => {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems, isCartOpen, setIsCartOpen, clearCart } = useCart();
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState("");

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before placing an order.",
        variant: "destructive",
      });
      return;
    }

    const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    setCurrentOrderId(orderId);
    setIsOrderPlaced(true);
    clearCart();
    
    toast({
      title: "Order placed successfully! 🎉",
      description: "Thank you for placing your order. Track your delivery in real-time.",
    });
  };

  const handleTrackOrder = () => {
    setIsCartOpen(false);
    setIsOrderPlaced(false);
    setIsTrackingOpen(true);
  };

  if (isOrderPlaced) {
    return (
      <>
        <Sheet open={isCartOpen} onOpenChange={(open) => {
          setIsCartOpen(open);
          if (!open) setIsOrderPlaced(false);
        }}>
          <SheetContent className="w-full sm:max-w-lg">
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="text-6xl">🎉</div>
              <h2 className="text-2xl font-bold text-center">Order Placed!</h2>
              <p className="text-center text-muted-foreground">
                Thank you for placing your order. Your groceries will be delivered to New Delhi within 30 minutes.
              </p>
              <div className="text-sm text-muted-foreground">
                Order ID: <span className="font-mono font-semibold">{currentOrderId}</span>
              </div>
              <div className="text-4xl">🚚</div>
              <Button 
                onClick={handleTrackOrder}
                className="mt-4 bg-primary hover:bg-primary/90"
              >
                Track Order
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setIsOrderPlaced(false);
                  setIsCartOpen(false);
                }}
              >
                Continue Shopping
              </Button>
            </div>
          </SheetContent>
        </Sheet>
        <OrderTracking 
          isOpen={isTrackingOpen} 
          setIsOpen={setIsTrackingOpen}
          orderId={currentOrderId}
        />
      </>
    );
  }

  return (
    <>
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent className="w-full sm:max-w-lg flex flex-col">
          <SheetHeader>
            <SheetTitle>Your Cart ({totalItems} items)</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto space-y-4 mt-4">
            {items.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Your cart is empty</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div className="flex-1 space-y-1">
                    <h3 className="font-medium text-sm">{item.name}</h3>
                    <p className="text-xs text-muted-foreground">{item.unit}</p>
                    <p className="font-semibold">₹{item.price}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 text-destructive"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t pt-4 space-y-4">
              {/* Delivery Address */}
              <div className="flex items-center space-x-2 p-3 bg-secondary rounded-lg">
                <MapPin className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-medium">Delivery Address</p>
                  <p className="text-xs text-muted-foreground">New Delhi, India</p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="flex items-center space-x-2 p-3 bg-secondary rounded-lg">
                <CreditCard className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-medium">Payment Method</p>
                  <p className="text-xs text-muted-foreground">Cash on Delivery</p>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center py-2 border-t">
                <span className="font-semibold">Total Amount:</span>
                <span className="font-bold text-lg">₹{totalPrice}</span>
              </div>

              <Button 
                onClick={handlePlaceOrder} 
                className="w-full"
                size="lg"
              >
                Place Order - ₹{totalPrice}
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
      <OrderTracking 
        isOpen={isTrackingOpen} 
        setIsOpen={setIsTrackingOpen}
        orderId={currentOrderId}
      />
    </>
  );
};