import React from 'react';
import Button from './Button';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-primary-blue to-[#005DFF] pt-32 pb-24 px-4 md:px-8">
      <div className="max-w-container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="max-w-[600px]">
            <h1 className="text-h1 text-text-inverse mb-6">
              Discover Your Dream Luxury Car
            </h1>
            <p className="text-body-large text-text-inverse mb-8 opacity-90">
              Explore our premium collection of luxury vehicles. From sleek sports cars to elegant sedans, find the perfect match for your lifestyle.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Browse Collection</Button>
              <Button variant="secondary" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary-blue">
                Learn More
              </Button>
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="relative">
              <div
                className="w-full h-[400px] bg-gray-light rounded-large flex items-center justify-center"
                style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.25)' }}
              >
                <div className="text-text-muted text-body">Luxury Car Image</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

