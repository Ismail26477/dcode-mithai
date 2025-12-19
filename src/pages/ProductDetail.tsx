import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingCart, Star, Minus, Plus, ChevronRight, Truck, Shield, RotateCcw, Award } from 'lucide-react';

// Mock product data
const productsData: Record<string, Product> = {
  '1': {
    id: 1,
    name: 'Kaju Katli Premium',
    price: 650,
    originalPrice: 750,
    description: 'Our signature Kaju Katli is crafted with premium cashews, pure ghee, and the finest sugar. Each piece melts in your mouth, delivering the authentic taste of traditional Indian sweets that has been perfected over three generations.',
    longDescription: `Kaju Katli, also known as Kaju Barfi, is one of India's most beloved sweets. Our premium version is made with:

• **Grade-A Cashews**: We source only the finest W240 grade cashews from Kerala
• **Pure Desi Ghee**: Traditional clarified butter for authentic taste
• **Natural Sweetener**: Refined sugar with no artificial additives
• **Silver Varak**: Edible silver foil for that luxurious finish

**Shelf Life**: 15 days at room temperature, 30 days refrigerated
**Storage**: Keep in a cool, dry place away from direct sunlight
**Allergens**: Contains tree nuts (cashews), dairy

Perfect for gifting during festivals, weddings, or any special celebration.`,
    images: [
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
      'https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=800&q=80',
      'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800&q=80',
      'https://images.unsplash.com/photo-1605197161470-5f0c9c0fc3a8?w=800&q=80',
    ],
    rating: 4.9,
    reviews: 234,
    badge: 'Best Seller',
    weights: [
      { label: '250g', price: 350 },
      { label: '500g', price: 650 },
      { label: '1kg', price: 1250 },
    ],
    category: 'Barfi',
    ingredients: ['Cashews', 'Sugar', 'Ghee', 'Cardamom', 'Silver Varak'],
    nutritionalInfo: { calories: '450 kcal', fat: '22g', carbs: '58g', protein: '8g' },
  },
  '2': {
    id: 2,
    name: 'Motichoor Ladoo',
    price: 450,
    description: 'Golden spheres of pure bliss, our Motichoor Ladoo is made from tiny boondi pearls soaked in saffron-infused sugar syrup, shaped with love and care.',
    longDescription: 'Traditional recipe passed down through generations...',
    images: [
      'https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=800&q=80',
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
    ],
    rating: 4.8,
    reviews: 189,
    weights: [
      { label: '250g', price: 250 },
      { label: '500g', price: 450 },
      { label: '1kg', price: 850 },
    ],
    category: 'Ladoo',
    ingredients: ['Besan', 'Sugar', 'Ghee', 'Saffron', 'Cardamom'],
    nutritionalInfo: { calories: '380 kcal', fat: '18g', carbs: '52g', protein: '6g' },
  },
};

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  longDescription: string;
  images: string[];
  rating: number;
  reviews: number;
  badge?: string;
  weights: { label: string; price: number }[];
  category: string;
  ingredients: string[];
  nutritionalInfo: { calories: string; fat: string; carbs: string; protein: string };
}

const reviews = [
  {
    id: 1,
    name: 'Priya Sharma',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Absolutely divine! The Kaju Katli melts in your mouth. Best I\'ve ever had outside of my grandmother\'s kitchen.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    verified: true,
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    rating: 5,
    date: '1 month ago',
    comment: 'Ordered for Diwali and everyone loved it. Fresh, authentic taste and beautiful packaging.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    verified: true,
  },
  {
    id: 3,
    name: 'Anita Gupta',
    rating: 4,
    date: '1 month ago',
    comment: 'Great quality sweets. Delivery was quick. Would have loved slightly less sugar but overall excellent.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    verified: true,
  },
];

const relatedProducts = [
  { id: 3, name: 'Pista Barfi', price: 580, image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&q=80', rating: 4.7 },
  { id: 4, name: 'Badam Katli', price: 620, image: 'https://images.unsplash.com/photo-1605197161470-5f0c9c0fc3a8?w=400&q=80', rating: 4.8 },
  { id: 5, name: 'Coconut Barfi', price: 380, image: 'https://images.unsplash.com/photo-1590080874088-eec64895b423?w=400&q=80', rating: 4.6 },
  { id: 6, name: 'Mix Dry Fruit Barfi', price: 750, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80', rating: 4.9 },
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = productsData[id || '1'] || productsData['1'];
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');

  const currentPrice = product.weights[selectedWeight].price * quantity;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-20 lg:pb-8">
        {/* Breadcrumb */}
        <div className="container-custom py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/mithai" className="hover:text-primary">Mithai</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        {/* Product Section */}
        <section className="container-custom py-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square rounded-3xl overflow-hidden bg-secondary">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-primary shadow-glow'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {product.badge && (
                <span className="inline-block bg-primary text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full">
                  {product.badge}
                </span>
              )}
              
              <div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  {product.name}
                </h1>
                <p className="text-muted-foreground mt-2">{product.category}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-gold text-gold'
                          : 'text-border'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-foreground">₹{currentPrice}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      ₹{product.originalPrice * quantity}
                    </span>
                    <span className="text-accent font-medium">
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Weight Selector */}
              <div>
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Select Weight
                </label>
                <div className="flex gap-3">
                  {product.weights.map((weight, index) => (
                    <button
                      key={weight.label}
                      onClick={() => setSelectedWeight(index)}
                      className={`px-6 py-3 rounded-xl border-2 transition-all ${
                        selectedWeight === index
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border text-muted-foreground hover:border-primary/50'
                      }`}
                    >
                      <div className="font-medium">{weight.label}</div>
                      <div className="text-sm">₹{weight.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border rounded-full">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 flex items-center justify-center hover:bg-secondary rounded-l-full transition-colors"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 flex items-center justify-center hover:bg-secondary rounded-r-full transition-colors"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Button variant="saffron" size="xl" className="flex-1 gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="xl"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={isWishlisted ? 'text-primary border-primary' : ''}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
                {[
                  { icon: Truck, text: 'Free Delivery on ₹999+' },
                  { icon: Shield, text: 'Secure Payment' },
                  { icon: RotateCcw, text: 'Easy Returns' },
                  { icon: Award, text: '100% Authentic' },
                ].map((badge) => (
                  <div key={badge.text} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <badge.icon className="w-4 h-4 text-primary" />
                    {badge.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="container-custom py-12">
          <div className="border-b border-border">
            <div className="flex gap-8">
              {(['description', 'reviews'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 font-medium transition-colors relative ${
                    activeTab === tab
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab === 'description' ? 'Description & Details' : `Reviews (${product.reviews})`}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="py-8">
            {activeTab === 'description' ? (
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                    About This Product
                  </h3>
                  <div className="prose prose-muted max-w-none">
                    <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                      {product.longDescription}
                    </p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="card-premium p-6">
                    <h4 className="font-semibold text-foreground mb-4">Ingredients</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.ingredients.map((ing) => (
                        <span
                          key={ing}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="card-premium p-6">
                    <h4 className="font-semibold text-foreground mb-4">Nutritional Info (per 100g)</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(product.nutritionalInfo).map(([key, value]) => (
                        <div key={key}>
                          <div className="text-sm text-muted-foreground capitalize">{key}</div>
                          <div className="font-medium text-foreground">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-3xl">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-4xl font-bold text-foreground">{product.rating}</span>
                      <div>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${
                                i < Math.floor(product.rating)
                                  ? 'fill-gold text-gold'
                                  : 'text-border'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">Based on {product.reviews} reviews</p>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline">Write a Review</Button>
                </div>

                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="card-premium p-6">
                      <div className="flex items-start gap-4">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold text-foreground">{review.name}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <div className="flex gap-0.5">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${
                                        i < review.rating
                                          ? 'fill-gold text-gold'
                                          : 'text-border'
                                      }`}
                                    />
                                  ))}
                                </div>
                                {review.verified && (
                                  <span className="text-xs text-accent">✓ Verified Purchase</span>
                                )}
                              </div>
                            </div>
                            <span className="text-sm text-muted-foreground">{review.date}</span>
                          </div>
                          <p className="text-muted-foreground mt-3">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Related Products */}
        <section className="container-custom py-12 border-t border-border">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="card-premium overflow-hidden group hover-lift"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 fill-gold text-gold" />
                    <span className="text-sm font-medium">{item.rating}</span>
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <p className="font-bold text-foreground mt-1">₹{item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <MobileNav />
      <div className="h-16 lg:hidden" />
    </div>
  );
};

export default ProductDetail;
