import { Facebook, Instagram, Twitter, Heart } from 'lucide-react';
import logo from 'figma:asset/c4eaec8f082e77a7e83d543da10f68b63e9fc4a6.png';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-4">
              <img 
                src={logo} 
                alt="African Tacos Logo" 
                className="w-20 h-20 object-cover rounded-full border-2 border-amber-700 ring-2 ring-amber-900"
              />
              <div>
                <h3 className="text-3xl tracking-tight">
                  African Tacos
                </h3>
                <p className="text-amber-600 italic">& Gourmet Pizzas</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Experience the perfect fusion of African heritage and contemporary 
              culinary artistry. Every meal is a celebration of culture and refined taste.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-red-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="size-5" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-red-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="size-5" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-red-600 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="size-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="text-gray-400 hover:text-red-500 transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-red-500 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Lesotho</li>
              <li>+266 5005 1486</li>
              <li>info@africantacohouse.com</li>
              <li>Mon-Sun: 10AM - 10PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} African Tacos. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              Made with love for food lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}