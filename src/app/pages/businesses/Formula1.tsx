export function Formula1() {
  return (
    <div>
      <section 
        className="relative bg-cover bg-center text-white py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1678732057617-3bcaf62af9ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Formula 1 Team</h1>
          <p className="text-2xl md:text-3xl max-w-3xl">
            Racing towards excellence on the world's most prestigious circuits.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Pro Vision Racing</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our Formula 1 team represents the pinnacle of motorsport engineering and competition. Since joining the F1 grid in 2021, we've been pushing the boundaries of performance and technology.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                With a state-of-the-art facility and a team of world-class engineers, drivers, and support staff, we compete at the highest level of motorsport.
              </p>
              <div className="aspect-video bg-black rounded-lg overflow-hidden mt-8">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="F1 Team Highlights"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1678732057617-3bcaf62af9ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
                alt="Formula 1 Racing" 
                className="rounded-lg shadow-2xl mb-8"
              />
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#D65F00] text-white p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold mb-1">23</div>
                  <div className="text-sm">Race Calendar</div>
                </div>
                <div className="bg-black text-white p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold mb-1">2</div>
                  <div className="text-sm">World-Class Drivers</div>
                </div>
                <div className="bg-[#D65F00] text-white p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold mb-1">500+</div>
                  <div className="text-sm">Team Members</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
