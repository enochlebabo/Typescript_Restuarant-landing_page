import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { Button } from './ui/button';

export function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      detail: '+266 5005 1486',
      action: 'tel:+26650051486'
    },
    {
      icon: MapPin,
      title: 'Location',
      detail: 'Lesotho',
      action: null
    },
    {
      icon: Clock,
      title: 'Hours',
      detail: 'Mon-Sun: 10AM - 10PM',
      action: null
    },
    {
      icon: Mail,
      title: 'Email',
      detail: 'info@africantacohouse.com',
      action: 'mailto:info@africantacohouse.com'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-amber-700 mb-4 uppercase tracking-widest text-sm">Get In Touch</p>
          <h2 className="text-5xl text-gray-900 mb-6 tracking-tight">
            Visit Our Restaurant
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We invite you to experience exceptional dining in an elegant atmosphere. 
            Reserve your table today.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 text-center hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-flex p-4 bg-amber-100 rounded-full mb-6">
                <info.icon className="size-8 text-amber-700" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2 font-medium">
                {info.title}
              </h3>
              {info.action ? (
                <a 
                  href={info.action}
                  className="text-gray-600 hover:text-amber-700 transition-colors"
                >
                  {info.detail}
                </a>
              ) : (
                <p className="text-gray-600">
                  {info.detail}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-amber-700 to-amber-800 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h3 className="text-4xl mb-4 tracking-tight">
            Ready to Experience Excellence?
          </h3>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Contact us today to make a reservation or place your order for an 
            unforgettable culinary journey
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg"
              className="bg-white text-amber-700 hover:bg-gray-100 px-10 py-6 rounded-full shadow-lg"
            >
              <Phone className="size-5 mr-2" />
              Make Reservation
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 px-10 py-6 rounded-full"
            >
              <MapPin className="size-5 mr-2" />
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}