// // components/Header.tsx
// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';
// import { FaPhoneAlt, FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa';

// const navigation = [
//   { name: 'Home', href: '/' },
//   { name: 'About', href: '/about' },
//   { name: 'Services', href: '/services' },
//   // { name: 'Gallery', href: '/gallery' },
//   { name: 'Contact', href: '/contact' },
// ];

// export default function Header() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="bg-white shadow-md sticky top-0 z-50">
//       <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
//         <div className="flex w-full items-center justify-between py-4">
//           {/* Logo and Business Name */}
//           {/* <div className="flex items-center space-x-2">
//             <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center">
//               <span className="text-white font-bold text-sm">RK</span>
//             </div>
//             <span className="text-xl font-bold text-gray-900">
//               RK <span className="text-green-600">Septic</span>
//             </span>
//           </div> */}
// <div className="flex items-center space-x-4">
//   <div className="h-16 w-16 rounded-full overflow-hidden flex-shrink-0">
//     <img 
//       src="/logo.png" 
//       alt="RK Logo" 
//       className="h-full w-full object-cover"
//     />
//   </div>
//   <span className="text-2xl font-bold text-gray-900">
//     RK <span className="text-green-600">Septic</span>
//   </span>
// </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex md:space-x-8">
//             {navigation.map((item) => (
//               <Link
//                 key={item.name}
//                 href={item.href}
//                 className="text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
//               >
//                 {item.name}
//               </Link>
//             ))}
//           </div>

//           {/* Desktop CTA Buttons */}
//           <div className="hidden md:flex md:space-x-4">
//             <a
//               href="tel:8374254251"
//               className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
//             >
//               <FaPhoneAlt className="h-4 w-4" />
//               Call Now
//             </a>
//             <a
//               href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20assistance."
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-500 transition-colors"
//             >
//               <FaWhatsapp className="h-4 w-4" />
//               WhatsApp
//             </a>
//           </div>

//           {/* Mobile menu button */}
//           <div className="flex md:hidden">
//             <button
//               type="button"
//               className="text-gray-700 hover:text-green-600"
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             >
//               {mobileMenuOpen ? (
//                 <FaTimes className="h-6 w-6" />
//               ) : (
//                 <FaBars className="h-6 w-6" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation Menu */}
//         {mobileMenuOpen && (
//           <div className="md:hidden py-4 pb-6 border-t border-gray-200">
//             <div className="flex flex-col space-y-4">
//               {navigation.map((item) => (
//                 <Link
//                   key={item.name}
//                   href={item.href}
//                   className="text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
//                   onClick={() => setMobileMenuOpen(false)}
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//               <div className="flex flex-col space-y-3 pt-4">
//                 <a
//                   href="tel:8374254251"
//                   className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm"
//                 >
//                   <FaPhoneAlt className="h-4 w-4" />
//                   Call Now
//                 </a>
//                 <a
//                   href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20assistance."
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm"
//                 >
//                   <FaWhatsapp className="h-4 w-4" />
//                   WhatsApp
//                 </a>
//               </div>
//             </div>
//           </div>
//         )}
//       </nav>
//     </header>
//   );
// }


// components/Header.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaPhoneAlt, FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa';
import Image from 'next/image';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  // { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex w-full items-center justify-between py-3 md:py-4">
          {/* Logo and Business Name */}
          <Link href="/" className="flex items-center space-x-3 group">
            {/* Logo Image Placeholder */}
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center shadow-md">
              {true ? ( // Set to true when you have an actual logo image
                <img 
                  src="/logo.png" 
                  alt="RK Septic Tank Cleaning Logo" 
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-white font-bold text-lg md:text-xl">RK</span>
              )}
            </div>
            {/* Full Business Name */}
            <div className="flex flex-col">
              <span className="text-base md:text-xl font-bold text-gray-900 leading-tight">
                RK <span className="text-green-600">Septic Tank</span>
              </span>
              <span className="text-xs md:text-sm text-gray-500 hidden sm:block">
                Cleaning Services
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex md:space-x-4">
            <a
              href="tel:8374254251"
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
            >
              <FaPhoneAlt className="h-4 w-4" />
              Call Now
            </a>
            <a
              href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-500 transition-colors"
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              className="text-gray-700 hover:text-green-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 pb-6 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-3 pt-4">
                <a
                  href="tel:8374254251"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm"
                >
                  <FaPhoneAlt className="h-4 w-4" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20assistance."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}