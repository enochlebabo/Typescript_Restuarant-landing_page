import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/button';
import logo from 'figma:asset/c4eaec8f082e77a7e83d543da10f68b63e9fc4a6.png';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Menu', id: 'menu' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => scrollToSection('home')}
          >
            <img 
              src={logo} 
              alt="African Tacos Logo" 
              className={`object-cover rounded-full border-2 border-amber-700 shadow-md ring-2 ring-amber-100 transition-all duration-300 ${
                isScrolled ? 'w-12 h-12' : 'w-16 h-16'
              }`}
            />
            <div>
              <h1 className={`transition-all duration-300 tracking-tight ${
                isScrolled ? 'text-xl' : 'text-2xl'
              } text-gray-900`}>
                African Tacos
              </h1>
              <p className="text-sm text-amber-700 italic">& Gourmet Pizzas</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="transition-colors hover:text-amber-700 text-gray-700 font-medium"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Button 
              className="bg-amber-700 hover:bg-amber-800 text-white rounded-full shadow-md"
            >
              <Phone className="size-4 mr-2" />
              Reserve
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="size-6" />
            ) : (
              <Menu className="size-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <nav className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-gray-900 hover:text-red-600 transition-colors py-2"
                >
                  {link.name}
                </button>
              ))}
              <Button 
                className="bg-red-600 hover:bg-red-700 text-white rounded-full mt-2"
              >
                <Phone className="size-4 mr-2" />
                Order Now
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}