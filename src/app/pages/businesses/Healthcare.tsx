export function Healthcare() {
  return (
    <div>
      <section 
        className="relative bg-cover bg-center text-white py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1764885415760-d3d8fff41fe3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Healthcare & Medicine</h1>
          <p className="text-2xl md:text-3xl max-w-3xl">
            Advancing health and wellness through quality care and innovation.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img 
              src="https://images.unsplash.com/photo-1764885415760-d3d8fff41fe3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
              alt="Healthcare Facility" 
              className="rounded-lg shadow-2xl"
            />
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Committed to Your Health</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our Healthcare Division operates state-of-the-art medical facilities, providing comprehensive healthcare services to communities across the region.
              </p>
              <p className="text-lg text-gray-600">
                From general practice to specialized treatments, we combine advanced medical technology with compassionate care to deliver the best possible outcomes for our patients.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Hospitals</h3>
              <p className="text-gray-600 text-sm">Multi-specialty hospitals with 24/7 emergency care</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">⚕️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Clinics</h3>
              <p className="text-gray-600 text-sm">Community clinics offering primary healthcare</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">🔬</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Diagnostics</h3>
              <p className="text-gray-600 text-sm">Advanced diagnostic and imaging centers</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">💊</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Pharmacy</h3>
              <p className="text-gray-600 text-sm">Full-service pharmacies and medical supplies</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
