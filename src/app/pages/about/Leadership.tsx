import { Linkedin, Mail } from 'lucide-react';

export function Leadership() {
  const leadership = [
    {
      name: "Dr. Michael Anderson",
      position: "Chief Executive Officer & Chairman",
      bio: "With over 25 years of experience in global business leadership, Dr. Anderson has been instrumental in transforming Pro Vision Innovations into a global powerhouse.",
      image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
    },
    {
      name: "Sarah Chen",
      position: "Chief Financial Officer",
      bio: "Sarah brings 20 years of financial expertise from Fortune 500 companies, driving strategic financial planning and investor relations.",
      image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
    },
    {
      name: "James Rodriguez",
      position: "Chief Operations Officer",
      bio: "James oversees global operations across all business units, ensuring operational excellence and continuous improvement.",
      image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
    },
    {
      name: "Dr. Aisha Patel",
      position: "Chief Technology Officer",
      bio: "Leading our digital transformation and innovation initiatives, Dr. Patel drives technological advancement across the organization.",
      image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
    },
    {
      name: "Marcus Williams",
      position: "Chief Sustainability Officer",
      bio: "Marcus champions our environmental and social responsibility initiatives, ensuring sustainable business practices.",
      image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
    },
    {
      name: "Elena Volkov",
      position: "Chief Strategy Officer",
      bio: "Elena leads strategic planning and business development, identifying growth opportunities and partnerships.",
      image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-[#D65F00] text-white py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Leadership Team</h1>
          <p className="text-2xl md:text-3xl max-w-3xl">
            Experienced leaders driving innovation and excellence across our organization.
          </p>
        </div>
      </section>

      {/* Leadership Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-white rounded-lg shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow">
                <div className="aspect-square bg-gradient-to-br from-[#D65F00] to-orange-600 relative overflow-hidden">
                  <img 
                    src={leader.image} 
                    alt={leader.name}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                  <p className="text-[#D65F00] font-semibold mb-4">{leader.position}</p>
                  <p className="text-gray-600 mb-6">{leader.bio}</p>
                  <div className="flex gap-4">
                    <button className="text-gray-600 hover:text-[#D65F00] transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </button>
                    <button className="text-gray-600 hover:text-[#D65F00] transition-colors">
                      <Mail className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Board of Directors</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Hon. Patricia Thompson</h3>
              <p className="text-[#D65F00] font-semibold mb-3">Independent Director, Chair of Audit Committee</p>
              <p className="text-gray-600">Former Secretary of Commerce with extensive experience in international trade and economic development.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Prof. David Kim</h3>
              <p className="text-[#D65F00] font-semibold mb-3">Independent Director, Chair of Governance Committee</p>
              <p className="text-gray-600">Distinguished professor of Business Strategy at Harvard Business School with expertise in corporate governance.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ambassador John Morrison</h3>
              <p className="text-[#D65F00] font-semibold mb-3">Independent Director</p>
              <p className="text-gray-600">Former U.S. Ambassador with deep knowledge of international relations and emerging markets.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
