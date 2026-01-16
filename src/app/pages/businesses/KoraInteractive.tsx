import { Code, Smartphone, Cloud, Zap } from 'lucide-react';

export function KoraInteractive() {
  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative bg-cover bg-center text-white py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Kora Interactive</h1>
          <p className="text-2xl md:text-3xl max-w-3xl">
            Leading digital transformation through innovative technology solutions.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">About Kora Interactive</h2>
              <p className="text-lg text-gray-600 mb-6">
                Kora Interactive is Pro Vision Innovations' flagship technology company, specializing in cutting-edge software development, mobile applications, and cloud solutions. Since its acquisition in 2012, Kora has grown to become one of the leading tech firms in emerging markets.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                With a team of over 1,500 engineers and developers, we serve clients across finance, healthcare, education, and e-commerce sectors, delivering innovative solutions that drive digital transformation.
              </p>
            </div>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Kora Interactive Overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Code className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Software Development</h3>
              <p className="text-gray-600">
                Custom software solutions tailored to your business needs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Smartphone className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mobile Apps</h3>
              <p className="text-gray-600">
                Native and cross-platform mobile applications for iOS and Android.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Cloud className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Cloud Solutions</h3>
              <p className="text-gray-600">
                Scalable cloud infrastructure and migration services.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Zap className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI & Analytics</h3>
              <p className="text-gray-600">
                Advanced AI solutions and data analytics platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#D65F00] mb-2">1,500+</div>
              <div className="text-gray-400">Tech Professionals</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#D65F00] mb-2">500+</div>
              <div className="text-gray-400">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#D65F00] mb-2">15</div>
              <div className="text-gray-400">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#D65F00] mb-2">98%</div>
              <div className="text-gray-400">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
