import { Button } from '@/components/ui/button';
import { Gift, Sparkles } from 'lucide-react';

const FestiveSection = () => {
  return (
    <section className="section-padding overflow-hidden">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Diwali Banner */}
          <div className="relative rounded-3xl overflow-hidden group hover-lift">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1605197161470-5f0c9c0fc3a8?w=800&q=80)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/40" />
            <div className="relative p-8 md:p-12 min-h-[400px] flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-gold" />
                <span className="text-gold font-medium text-sm">Limited Time</span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-background mb-3">
                Diwali Special Collection
              </h3>
              <p className="text-background/80 mb-6 max-w-sm">
                Celebrate the festival of lights with our exclusive range of premium gift boxes and sweets.
              </p>
              <Button variant="gold" size="lg" className="w-fit">
                Shop Diwali Collection
              </Button>
            </div>
          </div>

          {/* Gift Box Banner */}
          <div className="relative rounded-3xl overflow-hidden group hover-lift">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800&q=80)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40" />
            <div className="relative p-8 md:p-12 min-h-[400px] flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-4">
                <Gift className="w-5 h-5 text-primary-foreground" />
                <span className="text-primary-foreground font-medium text-sm">Customizable</span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3">
                Premium Gift Boxes
              </h3>
              <p className="text-primary-foreground/80 mb-6 max-w-sm">
                Create personalized gift boxes for weddings, corporate events, and special celebrations.
              </p>
              <Button variant="cream" size="lg" className="w-fit">
                Customize Your Box
              </Button>
            </div>
          </div>
        </div>

        {/* Bulk Order CTA */}
        <div className="mt-8 card-premium p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-secondary to-background">
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Planning a Big Celebration?
            </h3>
            <p className="text-muted-foreground mt-2">
              Get special discounts on bulk orders for weddings, corporate events & festivals.
            </p>
          </div>
          <Button variant="saffron" size="xl">
            Enquire for Bulk Orders
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FestiveSection;
