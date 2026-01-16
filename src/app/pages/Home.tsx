import { Link } from 'react-router-dom';
import { ArrowRight, Building, TrendingUp, Heart, Briefcase, Newspaper, Users, Phone, Leaf } from 'lucide-react';
import logo from '../../assets/cd78b12698b289a3b5b46f29b641eaa587502903.png';

export function Home() {
  const sections = [
    {
      icon: <Building className="w-12 h-12 text-[#D65F00]" />,
      title: 'About Us',
      description: 'Discover our vision, mission, and the values that drive Pro Vision Innovations to create sustainable solutions for tomorrow.',
      link: '/about/who-we-are'
    },
    {
      icon: <Briefcase className="w-12 h-12 text-[#D65F00]" />,
      title: 'Our Businesses',
      description: 'Explore our diverse range of innovative projects and business ventures across various industries.',
      link: '/businesses/kora-interactive'
    },
    {
      icon: <Leaf className="w-12 h-12 text-[#D65F00]" />,
      title: 'Sustainability',
      description: 'Learn about our commitment to environmental stewardship and sustainable business practices that protect our planet.',
      link: '/sustainability'
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-[#D65F00]" />,
      title: 'Investor Relations',
      description: 'Access financial reports, investor presentations, and key information for our shareholders and potential investors.',
      link: '/investor-relations'
    },
    {
      icon: <Heart className="w-12 h-12 text-[#D65F00]" />,
      title: 'Feed the Youths Foundation',
      description: 'Join us in our mission to empower and nourish the next generation through education and nutrition programs.',
      link: '/feed-the-youths'
    },
    {
      icon: <Newspaper className="w-12 h-12 text-[#D65F00]" />,
      title: 'Media Center',
      description: 'Stay updated with the latest news, press releases, and media coverage about Pro Vision Innovations.',
      link: '/media'
    },
    {
      icon: <Users className="w-12 h-12 text-[#D65F00]" />,
      title: 'Careers',
      description: 'Join our dynamic team and be part of an organization that values innovation, excellence, and growth.',
      link: '/career'
    },
    {
      icon: <Phone className="w-12 h-12 text-[#D65F00]" />,
      title: 'Contact Us',
      description: 'Get in touch with us for inquiries, partnerships, or to learn more about our services and initiatives.',
      link: '/contact'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-[#D65F00] text-white py-24 md:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Building Tomorrow's Solutions Today
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8">
                Pro Vision Innovations is a leading holding company committed to excellence, sustainability, and innovation across diverse industries.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="bg-[#D65F00] text-white px-8 py-3 rounded-md hover:bg-[#B54F00] transition-colors inline-flex items-center gap-2"
                >
                  Learn More <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="bg-white text-[#D65F00] px-8 py-3 rounded-md hover:bg-gray-100 transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <img src={logo} alt="Pro Vision Innovations" className="w-64 md:w-96 h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore Our Universe
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the various facets of Pro Vision Innovations and how we're making a difference across industries and communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sections.map((section, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow group"
              >
                <div className="mb-4">{section.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {section.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {section.description}
                </p>
                <Link
                  to={section.link}
                  className="inline-flex items-center gap-2 text-[#D65F00] hover:text-[#B54F00] transition-colors group-hover:gap-3"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#D65F00] mb-2">15+</div>
              <div className="text-gray-400">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#D65F00] mb-2">50+</div>
              <div className="text-gray-400">Portfolio Companies</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#D65F00] mb-2">10K+</div>
              <div className="text-gray-400">Employees</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#D65F00] mb-2">20+</div>
              <div className="text-gray-400">Countries</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}