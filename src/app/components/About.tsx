import { Flame, Pizza, Sparkles } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Flame,
      title: 'Authentic Flavors',
      description: 'Traditional recipes reimagined with modern culinary techniques',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Pizza,
      title: 'Artisan Cuisine',
      description: 'Handcrafted tacos and pizzas made with passion and precision',
      color: 'bg-amber-100 text-amber-700'
    },
    {
      icon: Sparkles,
      title: 'Premium Ingredients',
      description: 'Carefully sourced, fresh ingredients prepared daily',
      color: 'bg-slate-100 text-slate-700'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-amber-700 mb-4 uppercase tracking-widest text-sm">About Us</p>
          <h2 className="text-5xl text-gray-900 mb-6 tracking-tight">
            Culinary Excellence Redefined
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            African Tacos brings you an extraordinary culinary experience where 
            African heritage meets contemporary gastronomy. Our artisanal approach creates 
            unforgettable dishes that celebrate culture and refined taste.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className={`inline-flex p-4 rounded-xl ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="size-8" />
              </div>
              <h3 className="text-2xl text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}