import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Cars', 'Brands', 'About', 'Contact'];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-md'
          : 'bg-gradient-to-r from-primary-blue to-[#005DFF]'
      }`}
      style={{ height: '80px' }}
    >
      <div className="max-w-container mx-auto h-full px-8 flex items-center justify-between">
        <div className="text-h4 font-bold text-text-inverse">
          LuxuryCar
        </div>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-body font-medium transition-colors ${
                scrolled
                  ? 'text-text-heading hover:text-primary-blue'
                  : 'text-text-inverse hover:text-gold'
              }`}
            >
              {item}
            </a>
          ))}
        </div>
        <button
          className={`text-body font-medium transition-colors ${
            scrolled
              ? 'text-text-heading hover:text-primary-blue'
              : 'text-text-inverse hover:text-gold'
          }`}
        >
          Menu
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

