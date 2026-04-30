import { Button } from './ui/button';
import { Phone } from 'lucide-react';

export function Menu() {
  const menuItems = [
    {
      category: 'Signature Tacos',
      image: 'https://images.unsplash.com/photo-1700628651129-c9ee104c5240?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWNvcyUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY1ODM3NzkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      items: [
        { name: 'Jollof Taco', price: 'L65', description: 'Aromatic jollof rice with tender grilled chicken' },
        { name: 'Suya Beef Taco', price: 'L75', description: 'Premium beef with signature peanut sauce' },
        { name: 'Peri-Peri Prawn Taco', price: 'L85', description: 'Succulent prawns with house peri-peri glaze' },
        { name: 'Bobotie Lamb Taco', price: 'L80', description: 'Spiced lamb mince with apricot chutney' },
        { name: 'Chakalaka Veggie Taco', price: 'L55', description: 'Vegetable medley with African relish' }
      ]
    },
    {
      category: 'Premium Tacos',
      image: 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwdGFjb3N8ZW58MXx8fHwxNzM0NTc1MDMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      items: [
        { name: 'Nyama Choma Taco', price: 'L90', description: 'Flame-grilled premium beef with chimichurri' },
        { name: 'Bunny Chow Taco', price: 'L70', description: 'Curry-spiced chicken with fresh cilantro' },
        { name: 'Sosaties Taco', price: 'L75', description: 'Marinated skewered meat with apricot glaze' },
        { name: 'Boerewors Taco', price: 'L65', description: 'Artisan sausage with caramelized onions' },
        { name: 'Pap & Chakalaka Taco', price: 'L60', description: 'Traditional maize porridge fusion' }
      ]
    },
    {
      category: 'Gourmet Pizzas',
      image: 'https://images.unsplash.com/photo-1756361629888-90596c86fd79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHNsaWNlJTIwY2xvc2V1cHxlbnwxfHx8fDE3NjU4Mzc3OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      items: [
        { name: 'Berbere Chicken Pizza', price: 'L120', description: 'Ethiopian-inspired chicken with mozzarella' },
        { name: 'Bunny Chow Pizza', price: 'L130', description: 'Curry-flavored fusion with fresh herbs' },
        { name: 'Peri-Peri Supreme', price: 'L140', description: 'Spicy prawns with roasted peppers' },
        { name: 'Moroccan Lamb Pizza', price: 'L135', description: 'Spiced lamb with feta and arugula' }
      ]
    }
  ];

  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-amber-700 mb-4 uppercase tracking-widest text-sm">Our Menu</p>
          <h2 className="text-5xl text-gray-900 mb-6 tracking-tight">
            Exquisite Creations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Each dish is meticulously crafted, bringing together the finest ingredients 
            with time-honored techniques and modern innovation
          </p>
        </div>

        <div className="space-y-20">
          {menuItems.map((section, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image */}
                <div className={`relative h-96 md:h-auto overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <img 
                    src={section.image} 
                    alt={section.category}
                    className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-8 left-8">
                    <div className="inline-block px-4 py-1 bg-amber-700 text-white text-xs uppercase tracking-wider rounded-full mb-3">
                      Specialty
                    </div>
                    <h3 className="text-4xl text-white tracking-tight">
                      {section.category}
                    </h3>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="p-10 md:p-12 flex flex-col justify-center">
                  <div className="space-y-8">
                    {section.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-xl text-gray-900 font-medium">
                            {item.name}
                          </h4>
                          <span className="text-xl text-amber-700 font-semibold ml-4 whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button 
            size="lg"
            className="bg-amber-700 hover:bg-amber-800 text-white px-12 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            <Phone className="size-5 mr-2" />
            Call to Order: +266 5005 1486
          </Button>
        </div>
      </div>
    </section>
  );
}
