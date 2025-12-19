import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import { Award, Heart, Users, Leaf } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-20 lg:pb-8">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1920&q=80)' }}
          />
          <div className="absolute inset-0 bg-foreground/70" />
          <div className="container-custom relative text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-background mb-6">
              Our Heritage Story
            </h1>
            <p className="text-background/80 max-w-2xl mx-auto text-lg">
              Three generations of crafting authentic Indian sweets with love, 
              tradition, and the finest ingredients.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-up">
                <span className="text-primary font-medium text-sm tracking-wider uppercase">Since 1985</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  A Legacy of Sweetness
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    What started as a small shop in the heart of Mumbai has grown into a beloved 
                    brand trusted by thousands of families across India. Our journey began with 
                    our grandfather's vision to bring the authentic taste of traditional Indian 
                    sweets to every household.
                  </p>
                  <p>
                    Every recipe we use has been passed down through three generations, carefully 
                    preserved and perfected. We believe that the secret to great mithai lies not 
                    just in the ingredients, but in the love and care that goes into making each piece.
                  </p>
                  <p>
                    Today, while we've embraced modern technology for efficiency, our commitment 
                    to quality remains unchanged. We still use pure ghee, premium dry fruits, 
                    and time-honored techniques that make our sweets truly special.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <img
                  src="https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=400&q=80"
                  alt="Traditional sweets"
                  className="rounded-2xl h-64 w-full object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&q=80"
                  alt="Gift boxes"
                  className="rounded-2xl h-64 w-full object-cover mt-8"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-secondary/50 indian-pattern">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Our Values
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Award, title: 'Quality First', desc: 'Only the finest ingredients make it to our kitchen' },
                { icon: Heart, title: 'Made with Love', desc: 'Every sweet is crafted with passion and care' },
                { icon: Leaf, title: 'Pure & Natural', desc: 'No artificial colors, preservatives, or flavors' },
                { icon: Users, title: 'Family Tradition', desc: 'Recipes passed down through generations' },
              ].map((value, index) => (
                <div
                  key={value.title}
                  className="card-premium p-8 text-center animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-saffron flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { number: '39+', label: 'Years of Excellence' },
                { number: '50K+', label: 'Happy Customers' },
                { number: '100+', label: 'Sweet Varieties' },
                { number: '500+', label: 'Cities Delivered' },
              ].map((stat, index) => (
                <div key={stat.label} className="animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="font-display text-4xl md:text-5xl font-bold text-primary">{stat.number}</div>
                  <div className="text-muted-foreground mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileNav />
      <div className="h-16 lg:hidden" />
    </div>
  );
};

export default About;
