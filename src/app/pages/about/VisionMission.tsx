import { Target, Eye, Compass } from 'lucide-react';

export function VisionMission() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#D65F00] to-black text-white py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Vision & Mission</h1>
          <p className="text-2xl md:text-3xl max-w-3xl">
            Guiding principles that drive our success and shape our future.
          </p>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="bg-gradient-to-br from-[#D65F00] to-orange-600 text-white p-12 rounded-2xl shadow-2xl">
              <Eye className="w-16 h-16 mb-6" />
              <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-xl leading-relaxed">
                To be a global leader in sustainable business innovation, creating lasting value for our stakeholders while contributing positively to society and the environment. We envision a future where our diverse businesses work together to solve the world's most pressing challenges.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-gradient-to-br from-black to-gray-800 text-white p-12 rounded-2xl shadow-2xl">
              <Target className="w-16 h-16 mb-6" />
              <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl leading-relaxed">
                To invest in and nurture businesses that drive economic growth, technological advancement, and social progress through strategic leadership and operational excellence. We are committed to empowering our portfolio companies to achieve their full potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Compass className="w-16 h-16 text-[#D65F00] mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide every decision we make and action we take
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-6xl font-bold text-[#D65F00] mb-4">01</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in everything we do, setting the highest standards for quality and performance.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-6xl font-bold text-[#D65F00] mb-4">02</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600">
                We embrace innovation and continuously seek new ways to create value and solve problems.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-6xl font-bold text-[#D65F00] mb-4">03</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Integrity</h3>
              <p className="text-gray-600">
                We operate with transparency, honesty, and ethical principles in all our business dealings.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-6xl font-bold text-[#D65F00] mb-4">04</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Sustainability</h3>
              <p className="text-gray-600">
                We build businesses that benefit current and future generations while protecting our planet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Pillars */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Strategic Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-l-4 border-[#D65F00] pl-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Growth</h3>
              <p className="text-gray-600">
                Pursuing strategic acquisitions and organic growth opportunities in high-potential markets.
              </p>
            </div>
            <div className="border-l-4 border-[#D65F00] pl-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Operational Excellence</h3>
              <p className="text-gray-600">
                Optimizing operations and driving efficiency across all portfolio companies.
              </p>
            </div>
            <div className="border-l-4 border-[#D65F00] pl-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Value Creation</h3>
              <p className="text-gray-600">
                Creating sustainable value for shareholders, employees, customers, and communities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
