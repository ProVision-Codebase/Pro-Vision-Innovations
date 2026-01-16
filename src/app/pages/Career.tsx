import { Briefcase, TrendingUp, Users, Award, GraduationCap, Heart } from 'lucide-react';

export function Career() {
  const openPositions = [
    {
      title: 'Senior Software Engineer',
      department: 'Technology',
      location: 'New York, NY',
      type: 'Full-time'
    },
    {
      title: 'Sustainability Manager',
      department: 'Operations',
      location: 'San Francisco, CA',
      type: 'Full-time'
    },
    {
      title: 'Financial Analyst',
      department: 'Finance',
      location: 'Chicago, IL',
      type: 'Full-time'
    },
    {
      title: 'Marketing Director',
      department: 'Marketing',
      location: 'Remote',
      type: 'Full-time'
    },
    {
      title: 'Project Manager',
      department: 'Operations',
      location: 'Boston, MA',
      type: 'Full-time'
    },
    {
      title: 'Data Scientist',
      department: 'Technology',
      location: 'Austin, TX',
      type: 'Full-time'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#D65F00] to-black text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Careers at Pro Vision</h1>
          <p className="text-xl md:text-2xl max-w-3xl">
            Join a dynamic team that's shaping the future of sustainable innovation.
          </p>
        </div>
      </section>

      {/* Why Work Here */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Why Work With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <TrendingUp className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Growth Opportunities</h3>
              <p className="text-gray-600">
                Continuous learning and development programs to advance your career.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <Users className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Diverse Culture</h3>
              <p className="text-gray-600">
                An inclusive environment that values diversity and collaboration.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <Award className="w-12 h-12 text-[#D65F00] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Competitive Benefits</h3>
              <p className="text-gray-600">
                Comprehensive benefits package including health, retirement, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Employee Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
              <Heart className="w-6 h-6 text-[#D65F00] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Health & Wellness</h4>
                <p className="text-sm text-gray-600">Comprehensive medical, dental, and vision coverage</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
              <TrendingUp className="w-6 h-6 text-[#D65F00] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Retirement Plans</h4>
                <p className="text-sm text-gray-600">401(k) with company match and investment options</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
              <GraduationCap className="w-6 h-6 text-[#D65F00] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Learning & Development</h4>
                <p className="text-sm text-gray-600">Tuition reimbursement and professional training</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
              <Users className="w-6 h-6 text-[#D65F00] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Work-Life Balance</h4>
                <p className="text-sm text-gray-600">Flexible schedules and remote work options</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
              <Award className="w-6 h-6 text-[#D65F00] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Performance Bonuses</h4>
                <p className="text-sm text-gray-600">Annual performance-based incentives</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-white p-4 rounded-lg">
              <Briefcase className="w-6 h-6 text-[#D65F00] flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Career Advancement</h4>
                <p className="text-sm text-gray-600">Internal mobility and promotion opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Open Positions</h2>
          <div className="space-y-4 max-w-4xl mx-auto">
            {openPositions.map((position, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{position.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {position.department}
                      </span>
                      <span>•</span>
                      <span>{position.location}</span>
                      <span>•</span>
                      <span>{position.type}</span>
                    </div>
                  </div>
                  <button className="bg-[#D65F00] text-white px-6 py-2 rounded-md hover:bg-[#B54F00] transition-colors whitespace-nowrap">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Don't See Your Dream Job?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <button className="bg-[#D65F00] text-white px-8 py-3 rounded-md hover:bg-[#B54F00] transition-colors">
            Submit Your Resume
          </button>
        </div>
      </section>
    </div>
  );
}
