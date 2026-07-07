// components/Footer.tsx
import Link from 'next/link';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from 'react-icons/fa';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

const socialLinks = [
  { name: 'Facebook', icon: FaFacebookF, href: 'https://facebook.com/#' },
  { name: 'Instagram', icon: FaInstagram, href: 'https://instagram.com/#' },
  { name: 'Twitter', icon: FaTwitter, href: 'https://twitter.com/#' },
  { name: 'YouTube', icon: FaYoutube, href: 'https://youtube.com/#' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
                <div className="h-16 w-16 rounded-full overflow-hidden flex-shrink-0">
                    <img 
                      src="/logo.png" 
                      alt="RK Logo" 
                      className="h-full w-full object-cover"
                    />
                </div>
              <div className="flex flex-col">
              <span className="text-base md:text-xl font-bold  leading-tight">
                RK <span className="text-green-600">Septic Tank</span>
              </span>
              <span className="text-xs md:text-sm  hidden sm:block">
                Cleaning Services
              </span>
            </div>
            </div>

            <p className="text-blue-100 text-sm mb-4">
              Fast, Reliable & 24/7 Septic Tank Services in Hyderabad. Professional
              team with modern equipment for all your septic needs.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-200 hover:text-green-400 transition-colors"
                    aria-label={item.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-green-500 pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-blue-100 hover:text-green-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-green-500 pl-3">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <a href="tel:8374254251" className="text-blue-100 hover:text-white">
                  8374254251
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaWhatsapp className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <a
                  href="https://wa.me/918374254251"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-100 hover:text-white"
                >
                  8374254251
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:Hyderabadtelanganaseptictank@gmail.com"
                  className="text-blue-100 hover:text-white break-all"
                >
                  Hyderabadtelanganaseptictank@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span className="text-blue-100">
                  Phase-3, Road No: 4, Vinayaka Hills, Tirumala Nagar,
                  Vignanapuri Teachers Colony, B.N Reddy Nagar, Almasguda,
                  Hyderabad, Telangana 500112
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaClock className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span className="text-blue-100">24/7 Available</span>
              </li>
            </ul>
          </div>

          {/* Map & Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-green-500 pl-3">
              Service Area
            </h3>
            <div className="rounded-lg overflow-hidden mb-4">
              <iframe
                src="https://maps.google.com/maps?q=Phase-3%2C%20Road%20No%3A%204%2C%20Vinayaka%20Hills%2C%20Tirumala%20Nagar%2C%20Vignanapuri%20Teachers%20Colony%2C%20B.N%20Reddy%20Nagar%2C%20Almasguda%2C%20Hyderabad%2C%20Telangana%20500112&output=embed"
                width="100%"
                height="150"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="rounded-md"
                title="RK Septic Tank Cleaning Location"
              ></iframe>
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Phase-3%2C+Road+No%3A+4%2C+Vinayaka+Hills%2C+Tirumala+Nagar%2C+Vignanapuri+Teachers+Colony%2C+B.N+Reddy+Nagar%2C+Almasguda%2C+Hyderabad%2C+Telangana+500112"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 text-sm inline-flex items-center gap-1"
            >
              Get Directions →
            </a>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 pt-8 border-t border-blue-800">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-blue-200">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              24/7 Emergency Service
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              Fast Response
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              Affordable Pricing
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              Professional Team
            </span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-sm text-blue-300">
          <p>&copy; {currentYear} RK Septic Tank Cleaning. All rights reserved.</p>
          <p className="mt-1">
            Fast, Reliable & 24/7 Septic Tank Services in Hyderabad
          </p>
        </div>
      </div>
    </footer>
  );
}