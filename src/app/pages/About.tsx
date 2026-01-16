import { Target, Eye, Award, Globe } from 'lucide-react';

export function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#D65F00] to-black text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Pro Vision Innovations</h1>
          <p className="text-xl md:text-2xl max-w-3xl">
            A legacy of excellence, innovation, and sustainable growth across diverse industries.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
            <p className="text-lg text-gray-600 mb-6">
              Pro Vision Innovations is a premier holding company with a diverse portfolio spanning multiple industries including manufacturing, technology, real estate, and renewable energy. Since our founding, we have been committed to creating value for our stakeholders while maintaining the highest standards of corporate governance and social responsibility.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our success is built on a foundation of strategic investments, operational excellence, and a commitment to innovation. We identify opportunities in emerging markets and established industries alike, leveraging our expertise and resources to drive sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Eye className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be a global leader in sustainable business innovation, creating lasting value for our stakeholders while contributing positively to society and the environment.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Target className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To invest in and nurture businesses that drive economic growth, technological advancement, and social progress through strategic leadership and operational excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Award className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-600">Commitment to the highest standards in everything we do</p>
            </div>
            <div className="text-center">
              <Globe className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600">Pioneering new solutions for emerging challenges</p>
            </div>
            <div className="text-center">
              <Target className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Integrity</h3>
              <p className="text-gray-600">Operating with transparency and ethical principles</p>
            </div>
            <div className="text-center">
              <Eye className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Sustainability</h3>
              <p className="text-gray-600">Building businesses that benefit future generations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-32 h-32 bg-[#D65F00] rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-1">John Doe</h3>
              <p className="text-gray-400 mb-2">CEO & Chairman</p>
              <p className="text-sm text-gray-500">Leading the vision and strategic direction</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-[#D65F00] rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-1">Jane Smith</h3>
              <p className="text-gray-400 mb-2">Chief Financial Officer</p>
              <p className="text-sm text-gray-500">Overseeing financial operations and strategy</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-[#D65F00] rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-1">Michael Johnson</h3>
              <p className="text-gray-400 mb-2">Chief Operations Officer</p>
              <p className="text-sm text-gray-500">Managing day-to-day business operations</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
