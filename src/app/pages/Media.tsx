import { Newspaper, Video, Image, FileText, Calendar } from 'lucide-react';

export function Media() {
  const newsItems = [
    {
      date: 'January 5, 2026',
      title: 'Pro Vision Innovations Announces Q4 2025 Record Results',
      description: 'Company reports 25% year-over-year revenue growth driven by strong performance across all business segments.',
      category: 'Press Release'
    },
    {
      date: 'December 20, 2025',
      title: 'New Renewable Energy Project Launched in Southeast Asia',
      description: 'Pro Vision Innovations breaks ground on 500MW solar farm, furthering commitment to sustainability.',
      category: 'News'
    },
    {
      date: 'November 15, 2025',
      title: 'CEO Featured in Forbes Global Business Leaders',
      description: 'Recognition for innovative approach to sustainable business growth and corporate social responsibility.',
      category: 'Media Coverage'
    },
    {
      date: 'October 30, 2025',
      title: 'Partnership Announcement with Leading Tech Innovator',
      description: 'Strategic alliance to develop next-generation digital solutions for emerging markets.',
      category: 'Press Release'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-[#D65F00] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Media Center</h1>
          <p className="text-xl md:text-2xl max-w-3xl">
            Latest news, press releases, and media resources from Pro Vision Innovations.
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Latest News</h2>
          <div className="space-y-6">
            {newsItems.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <Newspaper className="w-8 h-8 text-[#D65F00] flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm text-gray-500">{item.date}</span>
                      <span className="px-3 py-1 bg-[#D65F00] text-white rounded-full text-xs">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <button className="text-[#D65F00] hover:text-[#B54F00] font-semibold">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Resources */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Media Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <FileText className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Press Kit</h3>
              <p className="text-sm text-gray-600 mb-4">Company logos, images, and brand guidelines</p>
              <button className="text-[#D65F00] hover:text-[#B54F00] text-sm font-semibold">
                Download
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Image className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Photo Gallery</h3>
              <p className="text-sm text-gray-600 mb-4">High-resolution images and photography</p>
              <button className="text-[#D65F00] hover:text-[#B54F00] text-sm font-semibold">
                View Gallery
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Video className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Video Library</h3>
              <p className="text-sm text-gray-600 mb-4">Corporate videos and presentations</p>
              <button className="text-[#D65F00] hover:text-[#B54F00] text-sm font-semibold">
                Watch Videos
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Calendar className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Events</h3>
              <p className="text-sm text-gray-600 mb-4">Upcoming events and conferences</p>
              <button className="text-[#D65F00] hover:text-[#B54F00] text-sm font-semibold">
                View Calendar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Media Inquiries</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            For press inquiries, interview requests, or media partnerships, please contact our Communications team.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <div>
              <p className="text-gray-400">Email</p>
              <p className="text-xl">media@provision.com</p>
            </div>
            <div className="hidden md:block text-gray-600">|</div>
            <div>
              <p className="text-gray-400">Phone</p>
              <p className="text-xl">+1 (555) 234-5678</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Stay Updated</h2>
            <p className="text-lg text-gray-600 mb-8">
              Subscribe to our newsletter to receive the latest news and updates from Pro Vision Innovations.
            </p>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-[#D65F00]"
              />
              <button className="bg-[#D65F00] text-white px-8 py-3 rounded-md hover:bg-[#B54F00] transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
