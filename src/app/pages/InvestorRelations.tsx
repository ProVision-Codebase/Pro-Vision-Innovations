import { TrendingUp, FileText, Calendar, DollarSign, BarChart3, PieChart } from 'lucide-react';

export function InvestorRelations() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#D65F00] to-black text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Investor Relations</h1>
          <p className="text-xl md:text-2xl max-w-3xl">
            Transparency, performance, and value creation for our shareholders.
          </p>
        </div>
      </section>

      {/* Financial Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Financial Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <DollarSign className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">$2.5B</div>
              <p className="text-gray-600">Annual Revenue</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <TrendingUp className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">18%</div>
              <p className="text-gray-600">YoY Growth</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <BarChart3 className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">$450M</div>
              <p className="text-gray-600">EBITDA</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <PieChart className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">22%</div>
              <p className="text-gray-600">ROE</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reports & Presentations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Reports & Presentations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <FileText className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Annual Reports</h3>
              <p className="text-gray-600 mb-4">Comprehensive financial and operational performance reports</p>
              <button className="text-[#D65F00] hover:text-[#B54F00] font-semibold">
                Download →
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Calendar className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quarterly Results</h3>
              <p className="text-gray-600 mb-4">Latest quarterly financial statements and updates</p>
              <button className="text-[#D65F00] hover:text-[#B54F00] font-semibold">
                Download →
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <BarChart3 className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Presentations</h3>
              <p className="text-gray-600 mb-4">Investor presentations and earnings calls</p>
              <button className="text-[#D65F00] hover:text-[#B54F00] font-semibold">
                View →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stock Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Stock Information</h2>
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-gray-600 mb-2">Stock Symbol</p>
                <p className="text-2xl font-bold text-gray-900">PVI</p>
              </div>
              <div>
                <p className="text-gray-600 mb-2">Exchange</p>
                <p className="text-2xl font-bold text-gray-900">NYSE</p>
              </div>
              <div>
                <p className="text-gray-600 mb-2">Current Price</p>
                <p className="text-2xl font-bold text-green-600">$125.50</p>
              </div>
              <div>
                <p className="text-gray-600 mb-2">Market Cap</p>
                <p className="text-2xl font-bold text-gray-900">$8.5B</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Calendar */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Upcoming Events</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-lg flex items-start gap-4">
              <Calendar className="w-8 h-8 text-[#D65F00] flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Q1 2026 Earnings Call</h3>
                <p className="text-gray-600 mb-2">March 15, 2026 | 10:00 AM EST</p>
                <button className="text-[#D65F00] hover:text-[#B54F00] text-sm font-semibold">
                  Add to Calendar →
                </button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg flex items-start gap-4">
              <Calendar className="w-8 h-8 text-[#D65F00] flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Annual Shareholder Meeting</h3>
                <p className="text-gray-600 mb-2">April 20, 2026 | 2:00 PM EST</p>
                <button className="text-[#D65F00] hover:text-[#B54F00] text-sm font-semibold">
                  Add to Calendar →
                </button>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg flex items-start gap-4">
              <Calendar className="w-8 h-8 text-[#D65F00] flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Investor Conference</h3>
                <p className="text-gray-600 mb-2">May 10, 2026 | Virtual Event</p>
                <button className="text-[#D65F00] hover:text-[#B54F00] text-sm font-semibold">
                  Add to Calendar →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Investor Relations Contact</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            For investor inquiries, please contact our Investor Relations team.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <div>
              <p className="text-gray-400">Email</p>
              <p className="text-xl">investors@provision.com</p>
            </div>
            <div className="hidden md:block text-gray-600">|</div>
            <div>
              <p className="text-gray-400">Phone</p>
              <p className="text-xl">+1 (555) 123-4567</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
