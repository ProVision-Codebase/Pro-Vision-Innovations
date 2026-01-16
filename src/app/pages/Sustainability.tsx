import { Leaf, Droplet, Recycle, Sun, Wind, Globe } from 'lucide-react';

export function Sustainability() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-700 to-[#D65F00] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Sustainability Commitment</h1>
          <p className="text-xl md:text-2xl max-w-3xl">
            Building a better tomorrow through responsible business practices and environmental stewardship.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Sustainability Vision</h2>
            <p className="text-lg text-gray-600 mb-6">
              At Pro Vision Innovations, sustainability is not just a commitment—it's embedded in our DNA. We believe that economic growth and environmental responsibility go hand in hand. Our sustainability initiatives focus on reducing our carbon footprint, promoting renewable energy, and creating value for all stakeholders.
            </p>
          </div>
        </div>
      </section>

      {/* Key Initiatives */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Key Initiatives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Sun className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Renewable Energy</h3>
              <p className="text-gray-600">
                Transitioning to 100% renewable energy across all our operations by 2030. Currently, 60% of our energy comes from renewable sources.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Droplet className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Water Conservation</h3>
              <p className="text-gray-600">
                Implementing advanced water recycling systems and reducing water consumption by 40% in our manufacturing facilities.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Recycle className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Waste Reduction</h3>
              <p className="text-gray-600">
                Achieving zero waste to landfill through comprehensive recycling and circular economy practices.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Wind className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Carbon Neutrality</h3>
              <p className="text-gray-600">
                Committed to achieving net-zero carbon emissions by 2035 through emission reduction and offset programs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Leaf className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Green Buildings</h3>
              <p className="text-gray-600">
                All new construction projects certified to LEED Gold or higher sustainability standards.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Globe className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community Impact</h3>
              <p className="text-gray-600">
                Supporting local communities through environmental education and sustainable development programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Goals & Targets */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">2030 Sustainability Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border-l-4 border-[#D65F00] pl-6">
              <div className="text-4xl font-bold text-[#D65F00] mb-2">100%</div>
              <p className="text-gray-900 font-semibold mb-1">Renewable Energy</p>
              <p className="text-gray-600">All operations powered by renewable sources</p>
            </div>
            <div className="border-l-4 border-[#D65F00] pl-6">
              <div className="text-4xl font-bold text-[#D65F00] mb-2">50%</div>
              <p className="text-gray-900 font-semibold mb-1">Carbon Reduction</p>
              <p className="text-gray-600">Reduction in total carbon emissions</p>
            </div>
            <div className="border-l-4 border-[#D65F00] pl-6">
              <div className="text-4xl font-bold text-[#D65F00] mb-2">Zero</div>
              <p className="text-gray-900 font-semibold mb-1">Waste to Landfill</p>
              <p className="text-gray-600">Complete waste diversion through recycling</p>
            </div>
            <div className="border-l-4 border-[#D65F00] pl-6">
              <div className="text-4xl font-bold text-[#D65F00] mb-2">40%</div>
              <p className="text-gray-900 font-semibold mb-1">Water Conservation</p>
              <p className="text-gray-600">Reduction in water consumption</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reports */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Sustainability Reports</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Download our annual sustainability reports to learn more about our progress and commitments.
          </p>
          <button className="bg-[#D65F00] text-white px-8 py-3 rounded-md hover:bg-[#B54F00] transition-colors">
            Download Latest Report
          </button>
        </div>
      </section>
    </div>
  );
}
