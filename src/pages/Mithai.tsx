import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import { Heart, ShoppingCart, Star, Filter, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const products = [
  { id: 1, name: 'Kaju Katli Premium', price: 650, originalPrice: 750, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80', rating: 4.9, reviews: 234, badge: 'Best Seller' },
  { id: 2, name: 'Motichoor Ladoo', price: 450, image: 'https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=400&q=80', rating: 4.8, reviews: 189 },
  { id: 3, name: 'Pista Barfi', price: 580, originalPrice: 650, image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&q=80', rating: 4.7, reviews: 156, badge: 'Popular' },
  { id: 4, name: 'Gulab Jamun', price: 380, image: 'https://images.unsplash.com/photo-1605197161470-5f0c9c0fc3a8?w=400&q=80', rating: 4.9, reviews: 312 },
  { id: 5, name: 'Besan Ladoo', price: 320, image: 'https://images.unsplash.com/photo-1590080874088-eec64895b423?w=400&q=80', rating: 4.6, reviews: 98 },
  { id: 6, name: 'Soan Papdi', price: 280, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80', rating: 4.5, reviews: 145 },
  { id: 7, name: 'Rasgulla', price: 350, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80', rating: 4.8, reviews: 267 },
  { id: 8, name: 'Mysore Pak', price: 420, image: 'https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=400&q=80', rating: 4.7, reviews: 178, badge: 'New' },
];

const Mithai = () => {
  const [selectedWeight, setSelectedWeight] = useState<Record<number, number>>({});

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-20 lg:pb-8">
        {/* Hero */}
        <section className="bg-gradient-cream indian-pattern py-16">
          <div className="container-custom text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
              Traditional Mithai
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Handcrafted with love using pure ghee and premium ingredients. 
              Experience the authentic taste of Indian sweets.
            </p>
          </div>
        </section>

        {/* Filters */}
        <div className="container-custom py-6 flex flex-wrap items-center justify-between gap-4 border-b border-border">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <div className="flex gap-2">
              {['All', 'Ladoo', 'Barfi', 'Peda', 'Bengali'].map((cat) => (
                <Button
                  key={cat}
                  variant={cat === 'All' ? 'default' : 'ghost'}
                  size="sm"
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
          <Button variant="ghost" size="sm" className="gap-2">
            Sort by: Popular
            <ChevronDown className="w-4 h-4" />
          </Button>
        </div>

        {/* Products Grid */}
        <div className="container-custom py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="card-premium overflow-hidden group hover-lift animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden block">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                      {product.badge}
                    </span>
                  )}
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors" onClick={(e) => e.preventDefault()}>
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <Button variant="saffron" className="w-full gap-2" onClick={(e) => e.preventDefault()}>
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </Button>
                  </div>
                </Link>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-4 h-4 fill-gold text-gold" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-display text-lg font-semibold hover:text-primary transition-colors">{product.name}</h3>
                  </Link>
                  <div className="flex gap-2 mt-3">
                    {['250g', '500g', '1kg'].map((w, i) => (
                      <button
                        key={w}
                        onClick={() => setSelectedWeight({ ...selectedWeight, [product.id]: i })}
                        className={`px-3 py-1 text-xs rounded-full border transition-all ${
                          (selectedWeight[product.id] ?? 0) === i
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border text-muted-foreground hover:border-primary/50'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <span className="text-xl font-bold">₹{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
      <div className="h-16 lg:hidden" />
    </div>
  );
};

export default Mithai;
