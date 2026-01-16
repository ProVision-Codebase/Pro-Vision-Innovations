interface BusinessTemplateProps {
  title: string;
  tagline: string;
  description: string;
  image: string;
  stats: Array<{ value: string; label: string }>;
  services: Array<{ title: string; description: string }>;
}

export function BusinessTemplate({ title, tagline, description, image, stats, services }: BusinessTemplateProps) {
  return (
    <div>
      <section 
        className="relative bg-cover bg-center text-white py-32"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('${image}')`
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">{title}</h1>
          <p className="text-2xl md:text-3xl max-w-3xl">{tagline}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-600 mb-8">{description}</p>
          </div>
        </div>
      </section>

      {stats.length > 0 && (
        <section className="py-16 bg-black text-white">
          <div className="container mx-auto px-4">
            <div className={`grid grid-cols-${stats.length} gap-8`}>
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-[#D65F00] mb-2">{stat.value}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {services.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">What We Offer</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

// Individual business pages using the template

export function Novani() {
  return <BusinessTemplate 
    title="Nóvani"
    tagline="Innovation in technology and digital solutions"
    description="Nóvani is our technology innovation arm, focusing on emerging technologies, digital transformation, and cutting-edge solutions for businesses worldwide."
    image="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "500+", label: "Clients Served" },
      { value: "150", label: "Tech Experts" },
      { value: "20+", label: "Countries" }
    ]}
    services={[
      { title: "Digital Transformation", description: "End-to-end digital transformation consulting and implementation." },
      { title: "Cloud Services", description: "Enterprise cloud solutions and migration services." },
      { title: "Cybersecurity", description: "Advanced security solutions to protect your digital assets." }
    ]}
  />;
}

export function Refinery() {
  return <BusinessTemplate 
    title="Refinery Operations"
    tagline="Energy solutions powering the future"
    description="Our refinery operations focus on efficient processing and distribution of petroleum products, while investing heavily in sustainable energy alternatives."
    image="https://images.unsplash.com/photo-1680970422424-f63d2355adb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "500K", label: "Barrels/Day Capacity" },
      { value: "1,200+", label: "Employees" },
      { value: "5", label: "Refineries" }
    ]}
    services={[
      { title: "Petroleum Processing", description: "State-of-the-art refining facilities" },
      { title: "Distribution", description: "Efficient distribution network" },
      { title: "Green Energy", description: "Investment in renewable alternatives" }
    ]}
  />;
}

export function Academy() {
  return <BusinessTemplate 
    title="Pro Vision Academy"
    tagline="Empowering minds, building futures"
    description="Our educational institutions provide world-class education from primary to tertiary level, focusing on STEM, business, and the arts."
    image="https://images.unsplash.com/photo-1707301280380-56f7e7a00aef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "15,000+", label: "Students" },
      { value: "25", label: "Institutions" },
      { value: "95%", label: "Graduate Success Rate" }
    ]}
    services={[
      { title: "Primary & Secondary", description: "Excellence in foundational education" },
      { title: "Tertiary Education", description: "University-level programs" },
      { title: "Vocational Training", description: "Practical skills development" }
    ]}
  />;
}

export function FoodProduction() {
  return <BusinessTemplate 
    title="Food Production"
    tagline="Nourishing communities, sustainably"
    description="Our food production division operates farms, processing facilities, and distribution networks to deliver quality food products while maintaining sustainable practices."
    image="https://images.unsplash.com/photo-1592085198739-ffcad7f36b54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "100K+", label: "Hectares Farmed" },
      { value: "50+", label: "Products" },
      { value: "15", label: "Processing Plants" }
    ]}
    services={[
      { title: "Agriculture", description: "Modern farming techniques" },
      { title: "Food Processing", description: "Quality processing facilities" },
      { title: "Distribution", description: "Nationwide distribution network" }
    ]}
  />;
}

export function RealEstate() {
  return <BusinessTemplate 
    title="Real Estate"
    tagline="Building communities, creating value"
    description="Our real estate portfolio includes commercial properties, residential developments, and mixed-use projects in prime locations across major cities."
    image="https://images.unsplash.com/photo-1760887497519-3b1c5a525836?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "$5B+", label: "Asset Value" },
      { value: "200+", label: "Properties" },
      { value: "50K+", label: "Units" }
    ]}
    services={[
      { title: "Commercial", description: "Premium office and retail spaces" },
      { title: "Residential", description: "Luxury apartments and communities" },
      { title: "Mixed-Use", description: "Integrated development projects" }
    ]}
  />;
}

export function Research() {
  return <BusinessTemplate 
    title="Research & Development"
    tagline="Innovation through discovery"
    description="Our R&D division conducts cutting-edge research in biotechnology, materials science, and emerging technologies to drive innovation across our portfolio."
    image="https://images.unsplash.com/photo-1614934273187-c83f8780fad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "300+", label: "Researchers" },
      { value: "50+", label: "Active Projects" },
      { value: "200+", label: "Patents" }
    ]}
    services={[
      { title: "Biotechnology", description: "Advanced biotech research" },
      { title: "Materials Science", description: "Next-gen materials development" },
      { title: "Innovation Labs", description: "Collaborative innovation spaces" }
    ]}
  />;
}

export function Fashion() {
  return <BusinessTemplate 
    title="Fashion & Lifestyle"
    tagline="Style meets sustainability"
    description="Our fashion division creates premium clothing and accessories with a focus on sustainable practices and ethical manufacturing."
    image="https://images.unsplash.com/photo-1583932387999-dcc7fb40bc40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "100+", label: "Retail Stores" },
      { value: "20+", label: "Brands" },
      { value: "30", label: "Countries" }
    ]}
    services={[
      { title: "Luxury Fashion", description: "Premium clothing lines" },
      { title: "Accessories", description: "Designer accessories and footwear" },
      { title: "Sustainable Fashion", description: "Eco-friendly collections" }
    ]}
  />;
}

export function Cognac() {
  return <BusinessTemplate 
    title="Cognac & Spirits"
    tagline="Crafting exceptional experiences"
    description="Our premium spirits division produces and distributes world-class cognac and other fine spirits, combining traditional craftsmanship with modern techniques."
    image="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "150+", label: "Years Heritage" },
      { value: "50+", label: "Awards" },
      { value: "80", label: "Countries Export" }
    ]}
    services={[
      { title: "Premium Cognac", description: "Aged to perfection" },
      { title: "Fine Spirits", description: "Curated collection" },
      { title: "Distribution", description: "Global reach" }
    ]}
  />;
}

export function Events() {
  return <BusinessTemplate 
    title="Events & Entertainment"
    tagline="Creating unforgettable moments"
    description="Our events division specializes in organizing world-class conferences, concerts, and entertainment experiences that bring people together."
    image="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "500+", label: "Events Annually" },
      { value: "2M+", label: "Attendees" },
      { value: "50", label: "Venues" }
    ]}
    services={[
      { title: "Corporate Events", description: "Professional conference management" },
      { title: "Concerts", description: "Live music and entertainment" },
      { title: "Sports Events", description: "Major sporting events" }
    ]}
  />;
}

export function Maritime() {
  return <BusinessTemplate 
    title="Maritime Operations"
    tagline="Navigating global trade"
    description="Our maritime division operates a modern fleet of vessels and port facilities, facilitating international trade and logistics."
    image="https://images.unsplash.com/photo-1760887136984-889819b11ae4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "50+", label: "Vessels" },
      { value: "5", label: "Ports" },
      { value: "100+", label: "Routes" }
    ]}
    services={[
      { title: "Shipping", description: "Container and bulk shipping" },
      { title: "Port Operations", description: "Modern port facilities" },
      { title: "Logistics", description: "End-to-end supply chain" }
    ]}
  />;
}

export function Basketball() {
  return <BusinessTemplate 
    title="Professional Basketball"
    tagline="Excellence on and off the court"
    description="Our professional basketball team competes at the highest level, inspiring fans and developing the next generation of talent."
    image="https://images.unsplash.com/photo-1638569795530-d617985ed7b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
    stats={[
      { value: "3", label: "Championships" },
      { value: "15K", label: "Arena Capacity" },
      { value: "500K+", label: "Fans" }
    ]}
    services={[
      { title: "Professional Team", description: "Elite basketball competition" },
      { title: "Youth Academy", description: "Developing future stars" },
      { title: "Community Programs", description: "Basketball for all" }
    ]}
  />;
}
