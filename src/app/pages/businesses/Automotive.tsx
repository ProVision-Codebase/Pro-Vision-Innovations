export function Automotive() {
  return (
    <div>
      <section 
        className="relative bg-cover bg-center text-white py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1760413451833-fcb5643423ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Automotive Division</h1>
          <p className="text-2xl md:text-3xl max-w-3xl">
            Driving the future of mobility with luxury and innovation.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Excellence in Motion</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our Automotive Division represents the pinnacle of luxury vehicle manufacturing and distribution. We partner with world-renowned brands to deliver exceptional automotive experiences.
              </p>
              <p className="text-lg text-gray-600">
                With dealerships across major cities and a commitment to electric vehicle technology, we're shaping the future of sustainable transportation.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1760413451833-fcb5643423ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
                alt="Luxury Car" 
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Portfolio</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Luxury Dealerships</h3>
              <p className="text-gray-600">
                Premium showrooms featuring the world's most prestigious automotive brands.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">EV Solutions</h3>
              <p className="text-gray-600">
                Leading the electric vehicle revolution with charging infrastructure and services.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">After-Sales Service</h3>
              <p className="text-gray-600">
                State-of-the-art service centers delivering exceptional customer care.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
