import { Heart, GraduationCap, Users, Target, Globe, TrendingUp } from 'lucide-react';

export function FeedTheYouths() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#D65F00] via-red-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Feed the Youths Foundation</h1>
          <p className="text-xl md:text-2xl max-w-3xl">
            Empowering the next generation through nutrition, education, and opportunity.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="w-16 h-16 text-[#D65F00] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-6">
              The Feed the Youths Foundation is Pro Vision Innovations' flagship social initiative dedicated to combating youth hunger and providing educational opportunities. We believe that every child deserves access to nutritious meals and quality education to reach their full potential.
            </p>
            <p className="text-lg text-gray-600">
              Through strategic partnerships with schools, communities, and NGOs, we're making a measurable impact on the lives of young people across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Users className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">School Meal Programs</h3>
              <p className="text-gray-600">
                Providing nutritious meals to over 50,000 students daily across 200 schools in underserved communities.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <GraduationCap className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Education Scholarships</h3>
              <p className="text-gray-600">
                Offering full scholarships and educational support to talented students from low-income families.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Target className="w-12 h-12 text-[#D65F00] mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Skills Training</h3>
              <p className="text-gray-600">
                Vocational training programs equipping young adults with practical skills for employment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#D65F00] mb-2">50K+</div>
              <p className="text-gray-600">Daily Meals Served</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#D65F00] mb-2">200+</div>
              <p className="text-gray-600">Partner Schools</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#D65F00] mb-2">1,500+</div>
              <p className="text-gray-600">Scholarship Recipients</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#D65F00] mb-2">15</div>
              <p className="text-gray-600">Countries Reached</p>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Get Involved</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Globe className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Donate</h3>
              <p className="text-gray-600 mb-4">Your contribution can provide meals and education to children in need</p>
              <button className="bg-[#D65F00] text-white px-6 py-2 rounded-md hover:bg-[#B54F00] transition-colors">
                Donate Now
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <Users className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Volunteer</h3>
              <p className="text-gray-600 mb-4">Join our team of volunteers making a difference in communities</p>
              <button className="bg-[#D65F00] text-white px-6 py-2 rounded-md hover:bg-[#B54F00] transition-colors">
                Sign Up
              </button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <TrendingUp className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Partner</h3>
              <p className="text-gray-600 mb-4">Collaborate with us to expand our reach and impact</p>
              <button className="bg-[#D65F00] text-white px-6 py-2 rounded-md hover:bg-[#B54F00] transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-900 p-8 rounded-lg">
              <p className="text-gray-300 italic mb-4">
                "The scholarship program changed my life. I can now pursue my dream of becoming a doctor and give back to my community."
              </p>
              <p className="text-[#D65F00] font-semibold">- Sarah M., Scholarship Recipient</p>
            </div>
            <div className="bg-gray-900 p-8 rounded-lg">
              <p className="text-gray-300 italic mb-4">
                "Thanks to the meal program, our students are healthier, more focused, and performing better academically."
              </p>
              <p className="text-[#D65F00] font-semibold">- Principal Johnson, Partner School</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
