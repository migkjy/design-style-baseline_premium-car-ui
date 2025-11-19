import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Button from './components/Button';
import CarCard from './components/CarCard';
import BrandGrid from './components/BrandGrid';
import StatsRow from './components/StatsRow';
import TestimonialCard from './components/TestimonialCard';

function App() {
  // Mock data
  const cars = [
    {
      title: 'BMW M5 Competition',
      subtitle: '2024 • Sedan • 4.4L V8',
      price: '$108,900',
      tags: ['New', 'Premium'],
    },
    {
      title: 'Mercedes-Benz S-Class',
      subtitle: '2024 • Sedan • 3.0L I6',
      price: '$114,500',
      tags: ['Luxury', 'New'],
    },
    {
      title: 'Audi RS6 Avant',
      subtitle: '2024 • Wagon • 4.0L V8',
      price: '$125,000',
      tags: ['Performance', 'Premium'],
    },
  ];

  const brands = [
    { name: 'BMW' },
    { name: 'Mercedes' },
    { name: 'Audi' },
    { name: 'Porsche' },
    { name: 'Tesla' },
    { name: 'Lexus' },
  ];

  const stats = [
    { number: '500+', label: 'Premium Vehicles' },
    { number: '50+', label: 'Brand Partners' },
    { number: '10K+', label: 'Happy Customers' },
    { number: '15+', label: 'Years Experience' },
  ];

  const testimonials = [
    {
      name: 'John Smith',
      rating: 5,
      text: 'Exceptional service and an amazing collection of luxury vehicles. Found my dream car here!',
    },
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'The team was professional and helped me find the perfect luxury sedan. Highly recommend!',
    },
    {
      name: 'Michael Chen',
      rating: 5,
      text: 'Outstanding experience from start to finish. The quality of vehicles is unmatched.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Dashboard Content */}
      <div className="max-w-container mx-auto px-4 md:px-8">
        
        {/* Buttons Section */}
        <section className="py-section-desktop">
          <h2 className="text-h2 text-text-heading mb-8">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="tertiary">Tertiary Button</Button>
          </div>
        </section>

        {/* Stats Row Section */}
        <section className="py-section-desktop">
          <h2 className="text-h2 text-text-heading mb-8">Statistics</h2>
          <StatsRow stats={stats} />
        </section>

        {/* Car Cards Section */}
        <section className="py-section-desktop">
          <h2 className="text-h2 text-text-heading mb-8">Featured Vehicles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car, index) => (
              <CarCard
                key={index}
                title={car.title}
                subtitle={car.subtitle}
                price={car.price}
                tags={car.tags}
                onViewDetails={() => console.log('View details:', car.title)}
                onCompare={() => console.log('Compare:', car.title)}
              />
            ))}
          </div>
        </section>

        {/* Brand Grid Section */}
        <section className="py-section-desktop">
          <h2 className="text-h2 text-text-heading mb-8">Top Brands</h2>
          <BrandGrid brands={brands} />
        </section>

        {/* Testimonials Section */}
        <section className="py-section-desktop">
          <h2 className="text-h2 text-text-heading mb-8">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                rating={testimonial.rating}
                text={testimonial.text}
              />
            ))}
          </div>
        </section>

        {/* Typography Section */}
        <section className="py-section-desktop">
          <h2 className="text-h2 text-text-heading mb-8">Typography</h2>
          <div className="space-y-4">
            <h1 className="text-h1">Heading 1 - 48px Bold</h1>
            <h2 className="text-h2">Heading 2 - 36px Bold</h2>
            <h3 className="text-h3">Heading 3 - 28px Semi-Bold</h3>
            <h4 className="text-h4">Heading 4 - 20px Semi-Bold</h4>
            <p className="text-body-large">Body Large - 18px Regular</p>
            <p className="text-body">Body - 16px Regular</p>
            <p className="text-small">Small - 14px Regular</p>
            <p className="text-tag uppercase">Tag - 12px Semi-Bold Uppercase</p>
          </div>
        </section>

        {/* Colors Section */}
        <section className="py-section-desktop">
          <h2 className="text-h2 text-text-heading mb-8">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="bg-primary-blue h-24 rounded-card mb-2"></div>
              <p className="text-small text-text-body">Primary Blue</p>
            </div>
            <div>
              <div className="bg-gold h-24 rounded-card mb-2"></div>
              <p className="text-small text-text-body">Gold</p>
            </div>
            <div>
              <div className="bg-green h-24 rounded-card mb-2"></div>
              <p className="text-small text-text-body">Green</p>
            </div>
            <div>
              <div className="bg-red h-24 rounded-card mb-2"></div>
              <p className="text-small text-text-body">Red</p>
            </div>
            <div>
              <div className="bg-sky-blue h-24 rounded-card mb-2"></div>
              <p className="text-small text-text-body">Sky Blue</p>
            </div>
            <div>
              <div className="bg-gray-light h-24 rounded-card mb-2"></div>
              <p className="text-small text-text-body">Gray Light</p>
            </div>
            <div>
              <div className="bg-deep-navy h-24 rounded-card mb-2"></div>
              <p className="text-small text-text-body text-white">Deep Navy</p>
            </div>
            <div>
              <div className="bg-card border border-gray-border h-24 rounded-card mb-2"></div>
              <p className="text-small text-text-body">Card White</p>
            </div>
          </div>
        </section>

      </div>

      {/* Footer */}
      <footer className="bg-deep-navy text-text-inverse py-12 mt-section-desktop">
        <div className="max-w-container mx-auto px-4 md:px-8 text-center">
          <p className="text-body">© 2024 LuxuryCar UI Design System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

