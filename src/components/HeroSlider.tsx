import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroSweets from '@/assets/hero-sweets.jpg';
import heroDiwali from '@/assets/hero-diwali.jpg';

const slides = [
  {
    id: 1,
    image: heroSweets,
    headline: 'Pure Ghee. Pure Happiness.',
    subtext: 'Traditional Indian Sweets Made Fresh Daily',
    cta: 'Order Now',
  },
  {
    id: 2,
    image: heroDiwali,
    headline: 'Celebrate Every Moment',
    subtext: 'Handcrafted Mithai for Your Special Occasions',
    cta: 'Explore Collection',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=1920&q=80',
    headline: 'Festive Delights Await',
    subtext: 'Exclusive Diwali & Wedding Gift Boxes',
    cta: 'Shop Festive',
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-700 ease-out ${
            index === currentSlide
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-105'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
          
          {/* Content */}
          <div className="relative h-full container-custom flex items-center">
            <div className="max-w-2xl">
              <h2
                className={`font-display text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight ${
                  index === currentSlide ? 'animate-fade-up' : ''
                }`}
                style={{ animationDelay: '0.2s' }}
              >
                {slide.headline}
              </h2>
              <p
                className={`text-xl md:text-2xl text-muted-foreground mb-8 ${
                  index === currentSlide ? 'animate-fade-up' : ''
                }`}
                style={{ animationDelay: '0.4s' }}
              >
                {slide.subtext}
              </p>
              <div
                className={`flex gap-4 ${
                  index === currentSlide ? 'animate-fade-up' : ''
                }`}
                style={{ animationDelay: '0.6s' }}
              >
                <Button variant="saffron" size="xl">
                  {slide.cta}
                </Button>
                <Button variant="outline" size="xl">
                  View Menu
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-soft"
      >
        <ChevronLeft className="w-6 h-6 text-foreground" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-soft"
      >
        <ChevronRight className="w-6 h-6 text-foreground" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 bg-primary'
                : 'w-2 bg-foreground/30 hover:bg-foreground/50'
            }`}
          />
        ))}
      </div>

      {/* Decorative Pattern */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSlider;
