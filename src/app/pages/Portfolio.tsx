import { Factory, Cpu, Building2, Zap, Plane, Heart } from 'lucide-react';

export function Portfolio() {
  const portfolioItems = [
    {
      icon: <Factory className="w-12 h-12 text-[#D65F00]" />,
      title: 'Manufacturing Division',
      description: 'State-of-the-art manufacturing facilities producing high-quality products for global markets.',
      industries: ['Automotive', 'Consumer Goods', 'Industrial Equipment']
    },
    {
      icon: <Cpu className="w-12 h-12 text-[#D65F00]" />,
      title: 'Technology & Innovation',
      description: 'Cutting-edge technology solutions and digital transformation services.',
      industries: ['Software Development', 'AI & ML', 'Cloud Services']
    },
    {
      icon: <Building2 className="w-12 h-12 text-[#D65F00]" />,
      title: 'Real Estate',
      description: 'Premium commercial and residential properties across major metropolitan areas.',
      industries: ['Commercial', 'Residential', 'Mixed-Use Development']
    },
    {
      icon: <Zap className="w-12 h-12 text-[#D65F00]" />,
      title: 'Renewable Energy',
      description: 'Sustainable energy solutions including solar, wind, and hydroelectric power.',
      industries: ['Solar Power', 'Wind Energy', 'Energy Storage']
    },
    {
      icon: <Plane className="w-12 h-12 text-[#D65F00]" />,
      title: 'Transportation & Logistics',
      description: 'Comprehensive logistics and supply chain management solutions.',
      industries: ['Freight', 'Warehousing', 'Distribution']
    },
    {
      icon: <Heart className="w-12 h-12 text-[#D65F00]" />,
      title: 'Healthcare Services',
      description: 'Quality healthcare facilities and medical services for communities.',
      industries: ['Hospitals', 'Clinics', 'Medical Equipment']
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-[#D65F00] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Portfolio</h1>
          <p className="text-xl md:text-2xl max-w-3xl">
            A diverse range of businesses driving innovation and growth across multiple sectors.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 mb-6">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.industries.map((industry, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Interested in Partnership Opportunities?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            We're always looking for strategic partnerships and investment opportunities. Get in touch to explore how we can work together.
          </p>
          <a
            href="/contact"
            className="bg-[#D65F00] text-white px-8 py-3 rounded-md hover:bg-[#B54F00] transition-colors inline-block"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
