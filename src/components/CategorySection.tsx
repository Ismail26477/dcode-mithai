import { Link } from 'react-router-dom';

const categories = [
  {
    id: 1,
    name: 'Mithai',
    description: 'Ladoo, Barfi, Peda & more',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
    link: '/mithai',
    color: 'from-saffron/20 to-gold/10',
  },
  {
    id: 2,
    name: 'Namkeen',
    description: 'Crispy savoury delights',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80',
    link: '/namkeen',
    color: 'from-sage/20 to-sage-light/10',
  },
  {
    id: 3,
    name: 'Sugar-Free',
    description: 'Guilt-free sweetness',
    image: 'https://images.unsplash.com/photo-1590080874088-eec64895b423?w=400&q=80',
    link: '/sugar-free',
    color: 'from-accent/20 to-accent/5',
  },
  {
    id: 4,
    name: 'Festive Specials',
    description: 'Diwali & celebration packs',
    image: 'https://images.unsplash.com/photo-1605197161470-5f0c9c0fc3a8?w=400&q=80',
    link: '/festive',
    color: 'from-terracotta/20 to-saffron/10',
  },
  {
    id: 5,
    name: 'Dry Fruit Sweets',
    description: 'Premium kaju & pista treats',
    image: 'https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=400&q=80',
    link: '/dry-fruit',
    color: 'from-gold/20 to-gold-light/10',
  },
  {
    id: 6,
    name: 'Gift Boxes',
    description: 'Curated gift collections',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&q=80',
    link: '/gifts',
    color: 'from-primary/20 to-primary/5',
  },
];

const CategorySection = () => {
  return (
    <section className="section-padding bg-gradient-cream indian-pattern">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-primary font-medium text-sm tracking-wider uppercase">
            Browse Our Selection
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
            Shop by Category
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Explore our authentic range of traditional Indian sweets and savouries,
            crafted with love and pure ingredients.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={category.link}
              className="group animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-premium p-4 md:p-6 text-center hover-lift group-hover:border-primary/30">
                <div
                  className={`w-20 h-20 md:w-24 md:h-24 mx-auto rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center overflow-hidden mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
