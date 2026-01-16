import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import logo from '../../assets/cd78b12698b289a3b5b46f29b641eaa587502903.png';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const businesses = [
    { name: 'Kora Interactive', path: '/businesses/kora-interactive' },
    { name: 'Nóvani', path: '/businesses/novani' },
    { name: 'Automotive', path: '/businesses/automotive' },
    { name: 'Refinery', path: '/businesses/refinery' },
    { name: 'Academy', path: '/businesses/academy' },
    { name: 'Healthcare and Medicine', path: '/businesses/healthcare' },
    { name: 'Food Production', path: '/businesses/food-production' },
    { name: 'Real Estate', path: '/businesses/real-estate' },
    { name: 'Research', path: '/businesses/research' },
    { name: 'Fashion', path: '/businesses/fashion' },
    { name: 'Cognac', path: '/businesses/cognac' },
    { name: 'Events', path: '/businesses/events' },
    { name: 'Maritime', path: '/businesses/maritime' },
    { name: 'Basketball', path: '/businesses/basketball' },
    { name: 'Formula 1 Team', path: '/businesses/formula1' }
  ];

  return (
    <nav className="bg-transparent absolute top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Pro Vision Innovations" className="h-12 w-auto" />
            <span className="text-xl font-bold text-white drop-shadow-lg">Pro Vision Innovations</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-white hover:text-[#D65F00] transition-colors drop-shadow-md">
              Home
            </Link>
            
            {/* About Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-white hover:text-[#D65F00] transition-colors drop-shadow-md">
                About <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-xl rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link to="/about/who-we-are" className="block px-4 py-3 hover:bg-gray-100 text-gray-800 border-b border-gray-200">
                  Who We Are
                </Link>
                <Link to="/about/vision-mission" className="block px-4 py-3 hover:bg-gray-100 text-gray-800 border-b border-gray-200">
                  Vision and Mission
                </Link>
                <Link to="/about/leadership" className="block px-4 py-3 hover:bg-gray-100 text-gray-800 border-b border-gray-200">
                  Leadership
                </Link>
                <Link to="/about/history-strategy" className="block px-4 py-3 hover:bg-gray-100 text-gray-800">
                  History and Strategy
                </Link>
              </div>
            </div>

            {/* Our Businesses Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-white hover:text-[#D65F00] transition-colors drop-shadow-md">
                Our Businesses <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all grid grid-cols-3 gap-px w-[600px]">
                {businesses.map((business, index) => (
                  <Link
                    key={index}
                    to={business.path}
                    className="px-4 py-3 hover:bg-gray-100 text-gray-800 text-sm border-b border-gray-100"
                  >
                    {business.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/sustainability" className="text-white hover:text-[#D65F00] transition-colors drop-shadow-md">
              Sustainability
            </Link>
            <Link to="/investor-relations" className="text-white hover:text-[#D65F00] transition-colors drop-shadow-md">
              Investor Relations
            </Link>
            <Link to="/feed-the-youths" className="text-white hover:text-[#D65F00] transition-colors drop-shadow-md">
              Feed the Youths
            </Link>
            <Link to="/media" className="text-white hover:text-[#D65F00] transition-colors drop-shadow-md">
              Media
            </Link>
            <Link to="/career" className="text-white hover:text-[#D65F00] transition-colors drop-shadow-md">
              Career
            </Link>
            <Link to="/contact" className="bg-[#D65F00] text-white px-6 py-2 rounded-md hover:bg-[#B54F00] transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 bg-white rounded-lg shadow-xl mt-2">
            <div className="flex flex-col gap-2">
              <Link to="/" className="px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              
              {/* About Mobile */}
              <div>
                <button 
                  onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
                  className="w-full px-4 py-2 text-gray-800 hover:bg-gray-100 flex items-center justify-between"
                >
                  About <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'about' ? 'rotate-180' : ''}`} />
                </button>
                {openDropdown === 'about' && (
                  <div className="bg-gray-50">
                    <Link to="/about/who-we-are" className="block px-8 py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      Who We Are
                    </Link>
                    <Link to="/about/vision-mission" className="block px-8 py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      Vision and Mission
                    </Link>
                    <Link to="/about/leadership" className="block px-8 py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      Leadership
                    </Link>
                    <Link to="/about/history-strategy" className="block px-8 py-2 text-gray-700 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      History and Strategy
                    </Link>
                  </div>
                )}
              </div>

              {/* Our Businesses Mobile */}
              <div>
                <button 
                  onClick={() => setOpenDropdown(openDropdown === 'businesses' ? null : 'businesses')}
                  className="w-full px-4 py-2 text-gray-800 hover:bg-gray-100 flex items-center justify-between"
                >
                  Our Businesses <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'businesses' ? 'rotate-180' : ''}`} />
                </button>
                {openDropdown === 'businesses' && (
                  <div className="bg-gray-50 max-h-96 overflow-y-auto">
                    {businesses.map((business, index) => (
                      <Link 
                        key={index}
                        to={business.path} 
                        className="block px-8 py-2 text-gray-700 hover:bg-gray-100" 
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {business.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/sustainability" className="px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                Sustainability
              </Link>
              <Link to="/investor-relations" className="px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                Investor Relations
              </Link>
              <Link to="/feed-the-youths" className="px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                Feed the Youths Foundation
              </Link>
              <Link to="/media" className="px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                Media
              </Link>
              <Link to="/career" className="px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                Career
              </Link>
              <Link to="/contact" className="mx-4 my-2 bg-[#D65F00] text-white px-6 py-2 rounded-md text-center" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
