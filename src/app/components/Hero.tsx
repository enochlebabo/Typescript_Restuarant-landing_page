import { Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import heroImage from 'figma:asset/5e64739864683b698ff39cd5e896259a37a5318e.png';
import logo from 'figma:asset/c4eaec8f082e77a7e83d543da10f68b63e9fc4a6.png';

export function Hero() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50">
      {/* Elegant Decorative Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40z' fill-opacity='0.15'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Logo */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="absolute inset-0 bg-amber-600 rounded-full blur-3xl opacity-10"></div>
                <img 
                  src={logo} 
                  alt="African Tacos Logo" 
                  className="relative w-64 h-64 object-cover rounded-full border-4 border-white shadow-2xl ring-4 ring-amber-100 animate-in fade-in zoom-in duration-500"
                />
              </div>
            </div>
            
            <div className="text-center lg:text-left">
              <h1 className="text-5xl lg:text-6xl text-gray-900 mb-4 tracking-tight">
                African Tacos
              </h1>
              
              <p className="text-2xl text-amber-700 mb-6 italic">
                & Gourmet Pizzas
              </p>

              <p className="text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                A refined culinary experience celebrating the vibrant flavors of Africa with contemporary flair.
              </p>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Button 
                size="lg"
                onClick={scrollToMenu}
                className="bg-amber-700 hover:bg-amber-800 text-white px-10 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Explore Menu
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                onClick={scrollToContact}
                className="border-2 border-amber-700 text-amber-700 hover:bg-amber-50 px-10 py-6 rounded-full transition-all"
              >
                Reserve Table
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <div className="flex items-center gap-3">
                <div className="bg-amber-700 p-3 rounded-full">
                  <Phone className="size-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide">Call us</p>
                  <p className="text-gray-900 font-medium">+266 5005 1486</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-amber-700 p-3 rounded-full">
                  <MapPin className="size-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide">Location</p>
                  <p className="text-gray-900 font-medium">Lesotho</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <img 
                src={heroImage} 
                alt="African Tacos - Gourmet Dining" 
                className="w-full h-auto"
              />
            </div>
            
            {/* Elegant Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-2xl shadow-2xl border border-amber-100">
              <p className="text-sm text-gray-500 uppercase tracking-wide mb-1">Premium Quality</p>
              <p className="text-3xl text-amber-700 font-light">Authentic</p>
              <p className="text-sm text-gray-500">African Cuisine</p>
            </div>
          </div>
        </div>
      </div>

      {/* Elegant Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}