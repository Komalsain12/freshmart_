import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Package, MapPin, CheckCircle, Clock, Truck, Home } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

interface OrderTrackingProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  orderId?: string;
}

const OrderTracking = ({ isOpen, setIsOpen, orderId = "ORD-12345" }: OrderTrackingProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(25);

  const steps = [
    {
      icon: Package,
      title: "Order Placed",
      description: "Your order has been confirmed",
      time: "2:30 PM",
      completed: true,
    },
    {
      icon: CheckCircle,
      title: "Preparing",
      description: "Items are being packed",
      time: "2:35 PM",
      completed: currentStep >= 1,
    },
    {
      icon: Truck,
      title: "Out for Delivery",
      description: "Your order is on the way",
      time: "2:45 PM",
      completed: currentStep >= 2,
    },
    {
      icon: Home,
      title: "Delivered",
      description: "Enjoy your fresh groceries!",
      time: "3:00 PM",
      completed: currentStep >= 3,
    },
  ];

  useEffect(() => {
    if (!isOpen) return;

    // Simulate order progress
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < 3) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
      
      setProgress((prev) => {
        if (prev < 100) {
          return Math.min(prev + 25, 100);
        }
        return prev;
      });

      setEstimatedTime((prev) => {
        if (prev > 0) {
          return Math.max(prev - 8, 0);
        }
        return prev;
      });
    }, 3000); // Progress every 3 seconds

    return () => clearInterval(interval);
  }, [isOpen]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Track Your Order
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Order ID & Status */}
          <div className="bg-gradient-primary text-primary-foreground rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Order ID</p>
                <p className="font-bold text-lg">{orderId}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Estimated Time</p>
                <p className="font-bold text-lg">{estimatedTime} mins</p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Order Progress</span>
              <span className="font-semibold">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Delivery Partner Info (when out for delivery) */}
          {currentStep >= 2 && currentStep < 3 && (
            <div className="border border-border rounded-lg p-4 bg-accent/10">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Delivery Partner</p>
                  <p className="text-sm text-muted-foreground">Rajesh Kumar</p>
                  <p className="text-sm text-muted-foreground">+91 98765 43210</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">
                  {estimatedTime > 10 ? "5.2 km away" : "0.8 km away"}
                </span>
              </div>
            </div>
          )}

          <Separator />

          {/* Order Timeline */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Order Timeline
            </h3>
            
            <div className="relative">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === steps.length - 1;
                
                return (
                  <div key={index} className="relative">
                    <div className="flex gap-4">
                      {/* Icon & Line */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center transition-all ${
                            step.completed
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        {!isLast && (
                          <div
                            className={`w-0.5 h-16 transition-all ${
                              step.completed ? "bg-primary" : "bg-border"
                            }`}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className={`pb-8 ${isLast ? "pb-0" : ""}`}>
                        <div className="flex items-center justify-between">
                          <p className={`font-semibold ${step.completed ? "text-foreground" : "text-muted-foreground"}`}>
                            {step.title}
                          </p>
                          <p className="text-sm text-muted-foreground">{step.time}</p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Delivery Address */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-semibold mb-1">Delivery Address</p>
                <p className="text-sm text-muted-foreground">
                  123 Main Street, Connaught Place<br />
                  New Delhi, India - 110001
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {currentStep < 3 && (
            <div className="space-y-2">
              <Button variant="outline" className="w-full">
                Contact Delivery Partner
              </Button>
              <Button variant="ghost" className="w-full text-destructive">
                Cancel Order
              </Button>
            </div>
          )}

          {currentStep === 3 && (
            <div className="bg-success/10 border border-success rounded-lg p-4 text-center">
              <CheckCircle className="h-12 w-12 text-success mx-auto mb-2" />
              <p className="font-semibold text-success">Order Delivered!</p>
              <p className="text-sm text-muted-foreground mt-1">
                Hope you enjoy your fresh groceries!
              </p>
              <Button className="w-full mt-4 bg-primary hover:bg-primary/90">
                Rate Your Experience
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default OrderTracking;
