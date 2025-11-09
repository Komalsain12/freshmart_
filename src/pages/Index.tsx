import { ArrowRight, Truck, Shield, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/data/categories";
import { featuredProducts } from "@/data/products";
import heroImage from "@/assets/hero-grocery.jpg";
import { useState } from "react";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const scrollToProducts = () => {
    document.getElementById('featured-products')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToCategories = () => {
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    scrollToProducts();
  };

  const getFilteredProducts = () => {
    if (!selectedCategory) return featuredProducts;
    
    const categoryMap: { [key: string]: string[] } = {
      'fruits': ['banana', 'apple', 'mango', 'orange', 'avocado'],
      'vegetables': ['carrot', 'spinach', 'tomato', 'onion', 'potato'],
      'dairy': ['milk', 'egg', 'yogurt', 'cheese', 'butter'],
      'beverages': ['juice', 'tea', 'coffee', 'water', 'coconut']
    };
    
    const categoryKeywords = categoryMap[selectedCategory] || [];
    return featuredProducts.filter(product => 
      categoryKeywords.some(keyword => 
        product.name.toLowerCase().includes(keyword)
      )
    );
  };
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
                Fresh Groceries
                <span className="block text-accent">Delivered Fast</span>
              </h1>
              <p className="text-lg text-white/90 max-w-md">
                Get farm-fresh groceries delivered to your door in under 30 minutes. 
                Quality guaranteed, convenience delivered.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90" onClick={scrollToProducts}>
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary" onClick={scrollToCategories}>
                  Browse Categories
                </Button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-white/80">
                  <Truck className="h-5 w-5" />
                  <span className="text-sm">Free Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <Shield className="h-5 w-5" />
                  <span className="text-sm">100% Fresh</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <Clock className="h-5 w-5" />
                  <span className="text-sm">30min Delivery</span>
                </div>
              </div>
            </div>
            
            <div className="relative animate-scale-in">
              <img
                src={heroImage}
                alt="Fresh groceries"
                className="w-full h-auto rounded-2xl shadow-hover"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-lg p-3 animate-bounce-gentle">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="font-medium text-sm">4.9/5 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our wide range of fresh, quality products organized by category for easy shopping
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div 
                key={category.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => handleCategoryClick(category.id)}
              >
                <CategoryCard {...category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured-products" className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                {selectedCategory ? 
                  `${categories.find(c => c.id === selectedCategory)?.title || 'Products'}` : 
                  'Featured Products'
                }
              </h2>
              <p className="text-muted-foreground">
                {selectedCategory ? 
                  `Browse our ${categories.find(c => c.id === selectedCategory)?.title.toLowerCase()} selection` :
                  'Hand-picked favorites and best-selling items'
                }
              </p>
            </div>
            <div className="flex gap-2">
              {selectedCategory && (
                <Button variant="outline" onClick={() => setSelectedCategory(null)}>
                  Show All
                </Button>
              )}
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {getFilteredProducts().map((product, index) => (
              <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Get your groceries delivered in under 30 minutes, guaranteed fresh and on time.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="h-16 w-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-success" />
              </div>
              <h3 className="text-xl font-semibold">Quality Guarantee</h3>
              <p className="text-muted-foreground">
                100% satisfaction guaranteed. If you're not happy, we'll make it right.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                <Star className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">Best Prices</h3>
              <p className="text-muted-foreground">
                Competitive prices with regular discounts and special offers for our customers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
