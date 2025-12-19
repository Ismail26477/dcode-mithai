import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  weights: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: 'Kaju Katli Premium',
    price: 650,
    originalPrice: 750,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
    rating: 4.9,
    reviews: 234,
    badge: 'Best Seller',
    weights: ['250g', '500g', '1kg'],
  },
  {
    id: 2,
    name: 'Motichoor Ladoo',
    price: 450,
    image: 'https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=400&q=80',
    rating: 4.8,
    reviews: 189,
    weights: ['250g', '500g', '1kg'],
  },
  {
    id: 3,
    name: 'Pista Barfi',
    price: 580,
    originalPrice: 650,
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&q=80',
    rating: 4.7,
    reviews: 156,
    badge: 'Popular',
    weights: ['250g', '500g', '1kg'],
  },
  {
    id: 4,
    name: 'Gulab Jamun',
    price: 380,
    image: 'https://images.unsplash.com/photo-1605197161470-5f0c9c0fc3a8?w=400&q=80',
    rating: 4.9,
    reviews: 312,
    weights: ['6 pcs', '12 pcs', '24 pcs'],
  },
];

const ProductCard = ({ product }: { product: Product }) => {
  const [selectedWeight, setSelectedWeight] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="card-premium overflow-hidden group hover-lift">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden block">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {/* Wishlist */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            isWishlisted
              ? 'bg-primary text-primary-foreground'
              : 'bg-background/80 backdrop-blur-sm text-foreground hover:bg-background'
          }`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        {/* Quick Add */}
        <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <Button variant="saffron" className="w-full gap-2">
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-gold text-gold" />
            <span className="text-sm font-medium text-foreground">{product.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
        </div>

        {/* Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Weight Selector */}
        <div className="flex gap-2 mt-3">
          {product.weights.map((weight, index) => (
            <button
              key={weight}
              onClick={() => setSelectedWeight(index)}
              className={`px-3 py-1 text-xs rounded-full border transition-all duration-200 ${
                selectedWeight === index
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-muted-foreground hover:border-primary/50'
              }`}
            >
              {weight}
            </button>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-xl font-bold text-foreground">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{product.originalPrice}
            </span>
          )}
          {product.originalPrice && (
            <span className="text-xs text-accent font-medium">
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const BestSellers = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase">
              Customer Favorites
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
              Best Sellers
            </h2>
          </div>
          <Button variant="outline">View All Products</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
