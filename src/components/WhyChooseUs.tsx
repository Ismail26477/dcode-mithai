import { Sparkles, Leaf, Shield, Truck, Heart, Award } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: '100% Pure Ingredients',
    description: 'Only the finest quality ingredients from trusted sources',
  },
  {
    icon: Leaf,
    title: 'Freshly Prepared Daily',
    description: 'Made fresh every morning for authentic taste',
  },
  {
    icon: Shield,
    title: 'Hygienic Packaging',
    description: 'Food-grade packaging ensuring freshness & safety',
  },
  {
    icon: Truck,
    title: 'Pan-India Delivery',
    description: 'Fast delivery across India with care',
  },
  {
    icon: Heart,
    title: 'Authentic Recipes',
    description: 'Traditional family recipes passed through generations',
  },
  {
    icon: Award,
    title: 'Trusted by Thousands',
    description: '10,000+ happy customers and counting',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-secondary/50 indian-pattern">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-primary font-medium text-sm tracking-wider uppercase">
            Our Promise
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
            Why Choose Crown of Sweets
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            We blend tradition with trust to bring you the most authentic Indian sweets experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="card-premium p-8 text-center hover-lift animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-saffron flex items-center justify-center mx-auto mb-6">
                <feature.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
