export function WhoWeAre() {
  return (
    <div >
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center text-white py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc2NzkwMDYxNXww&ixlib=rb-4.1.0&q=80&w=1080')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Who We Are</h1>
          <p className="text-2xl md:text-3xl max-w-3xl">
            A global leader in innovation, sustainability, and excellence.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Pro Vision Innovations is a premier holding company with a diverse portfolio spanning multiple industries including manufacturing, technology, real estate, and renewable energy. Since our founding over 15 years ago, we have been committed to creating value for our stakeholders while maintaining the highest standards of corporate governance and social responsibility.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our success is built on a foundation of strategic investments, operational excellence, and a commitment to innovation. We identify opportunities in emerging markets and established industries alike, leveraging our expertise and resources to drive sustainable growth.
              </p>
              <p className="text-lg text-gray-600">
                Today, we operate in over 20 countries, employ more than 10,000 people, and continue to expand our reach and impact across the globe.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1707301280380-56f7e7a00aef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN0cmF0ZWd5JTIwbWVldGluZ3xlbnwxfHx8fDE3NjgwMDM5NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Business Strategy" 
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">Our Story in Motion</h2>
            <p className="text-xl text-gray-600 mb-8 text-center">
              Watch how Pro Vision Innovations is shaping the future of business
            </p>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Company Overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">What Sets Us Apart</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Reach</h3>
              <p className="text-gray-600">
                Operating across 20+ countries with a diverse portfolio of businesses serving millions of customers worldwide.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Innovation Focus</h3>
              <p className="text-gray-600">
                Investing heavily in R&D and emerging technologies to stay ahead of industry trends and market demands.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sustainable Growth</h3>
              <p className="text-gray-600">
                Committed to building businesses that create long-term value while protecting the environment and society.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
