import { Calendar, TrendingUp, Award } from 'lucide-react';

export function HistoryStrategy() {
  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center text-white py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1707301280380-56f7e7a00aef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">History & Strategy</h1>
          <p className="text-2xl md:text-3xl max-w-3xl">
            A journey of growth, innovation, and strategic excellence.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Journey</h2>
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-32 text-right">
                <div className="text-3xl font-bold text-[#D65F00]">2009</div>
              </div>
              <div className="flex-1 border-l-4 border-[#D65F00] pl-8 pb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Foundation</h3>
                <p className="text-gray-600">Pro Vision Innovations was founded with a vision to create sustainable value across diverse industries.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-32 text-right">
                <div className="text-3xl font-bold text-[#D65F00]">2012</div>
              </div>
              <div className="flex-1 border-l-4 border-[#D65F00] pl-8 pb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">First Major Acquisition</h3>
                <p className="text-gray-600">Acquired Kora Interactive, marking our entry into the technology sector.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-32 text-right">
                <div className="text-3xl font-bold text-[#D65F00]">2015</div>
              </div>
              <div className="flex-1 border-l-4 border-[#D65F00] pl-8 pb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Global Expansion</h3>
                <p className="text-gray-600">Expanded operations to 10 countries across three continents.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-32 text-right">
                <div className="text-3xl font-bold text-[#D65F00]">2018</div>
              </div>
              <div className="flex-1 border-l-4 border-[#D65F00] pl-8 pb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Sustainability Commitment</h3>
                <p className="text-gray-600">Launched our comprehensive sustainability initiative and Feed the Youths Foundation.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-32 text-right">
                <div className="text-3xl font-bold text-[#D65F00]">2021</div>
              </div>
              <div className="flex-1 border-l-4 border-[#D65F00] pl-8 pb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Portfolio Diversification</h3>
                <p className="text-gray-600">Expanded into sports and entertainment with basketball team and Formula 1 acquisitions.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-32 text-right">
                <div className="text-3xl font-bold text-[#D65F00]">2024</div>
              </div>
              <div className="flex-1 border-l-4 border-[#D65F00] pl-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Record Growth</h3>
                <p className="text-gray-600">Achieved record revenue of $2.5B with operations in 20+ countries.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Focus */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Strategic Focus Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-xl">
              <Calendar className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Market Leadership</h3>
              <p className="text-gray-600">
                Establishing and maintaining leadership positions in our core markets through innovation and operational excellence.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-xl">
              <TrendingUp className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Strategic Growth</h3>
              <p className="text-gray-600">
                Pursuing selective acquisitions and partnerships that align with our vision and create synergies across our portfolio.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-xl">
              <Award className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Operational Excellence</h3>
              <p className="text-gray-600">
                Driving continuous improvement and efficiency across all business units to maximize shareholder value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2030 Vision */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Vision 2030</h2>
            <p className="text-xl text-gray-300 mb-12">
              Our strategic roadmap for the next decade
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-5xl font-bold text-[#D65F00] mb-4">$10B</div>
                <p className="text-gray-300">Annual Revenue Target</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-[#D65F00] mb-4">30+</div>
                <p className="text-gray-300">Countries of Operation</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-[#D65F00] mb-4">Net Zero</div>
                <p className="text-gray-300">Carbon Emissions</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
