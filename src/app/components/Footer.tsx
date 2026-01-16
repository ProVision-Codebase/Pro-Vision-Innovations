import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import logo from '../../assets/cd78b12698b289a3b5b46f29b641eaa587502903.png';

export function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <img src={logo} alt="Pro Vision Innovations" className="h-16 w-auto mb-4" />
            <p className="text-gray-400 text-sm">
              Building a sustainable future through innovation and excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#D65F00] font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                About Us
              </Link>
              <Link to="/portfolio" className="text-gray-400 hover:text-white transition-colors">
                Portfolio
              </Link>
              <Link to="/sustainability" className="text-gray-400 hover:text-white transition-colors">
                Sustainability
              </Link>
              <Link to="/career" className="text-gray-400 hover:text-white transition-colors">
                Careers
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-[#D65F00] font-semibold mb-4">Resources</h3>
            <div className="flex flex-col gap-2">
              <Link to="/investor-relations" className="text-gray-400 hover:text-white transition-colors">
                Investor Relations
              </Link>
              <Link to="/media" className="text-gray-400 hover:text-white transition-colors">
                Media Center
              </Link>
              <Link to="/feed-the-youths" className="text-gray-400 hover:text-white transition-colors">
                Feed the Youths
              </Link>
              <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-[#D65F00] font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-[#D65F00] transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#D65F00] transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#D65F00] transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#D65F00] transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Pro Vision Innovations. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
