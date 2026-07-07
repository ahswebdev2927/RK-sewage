// app/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import Services from '@/Components/Home/services'
import Cta from '@/Components/Home/cta'
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaTruck,
  FaTrashAlt,
  FaWater,
  FaRecycle,
  FaIndustry,
  FaWrench,
  FaBroom,
  FaPumpSoap,
  FaHardHat,
  FaSoap,
  FaMapMarkerAlt,
  FaEnvelope,
  FaClock,
  FaCheckCircle,
} from 'react-icons/fa';

// Service data with icons
const services = [
  {
    name: 'Septic Tank Cleaning',
    description: 'Complete cleaning to remove waste and maintain hygiene',
    icon: FaTrashAlt,
  },
  {
    name: 'Septic Tank Pumping',
    description: 'Safe removal of sludge using advanced vacuum machines',
    icon: FaPumpSoap,
  },
  {
    name: 'Desludging',
    description: 'Efficient removal of accumulated sludge from tanks',
    icon: FaWater,
  },
  {
    name: 'Faecal Sludge Management',
    description: 'Proper disposal and eco-friendly handling',
    icon: FaRecycle,
  },
  {
    name: 'Vacuum / Machine Pumping',
    description: 'High-powered machines for fast service',
    icon: FaIndustry,
  },
  {
    name: 'Septic System Maintenance',
    description: 'Regular inspection and maintenance services',
    icon: FaWrench,
  },
  {
    name: 'Drainage Cleaning Services',
    description: 'Clearing blocked drains and pipelines',
    icon: FaBroom,
  },
  {
    name: 'Sewage Cleaning',
    description: 'Cleaning sewage lines and preventing overflow',
    icon: FaWater,
  },
  {
    name: 'Manhole Cleaning',
    description: 'Safe and thorough manhole cleaning services',
    icon: FaHardHat,
  },
  {
    name: 'Septic Tank Unclogging',
    description: 'Removing blockages quickly',
    icon: FaPumpSoap,
  },
  {
    name: 'Deep Cleaning',
    description: 'Intensive cleaning for heavily used tanks',
    icon: FaSoap,
  },
];

// Gallery placeholder images (replace with actual Google Photos links)
// Since the provided Google Photos link is a shareable album, you'll need to extract direct image URLs.
// For now, we use Unsplash placeholders with relevant keywords.
const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
    alt: 'Septic tank cleaning truck',
  },
  {
    src: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop',
    alt: 'Professional cleaning service',
  },
  {
    src: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=400&h=300&fit=crop',
    alt: 'Vacuum pumping machine',
  },
  {
    src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=300&fit=crop',
    alt: 'Drainage cleaning',
  },
  {
    src: 'https://images.unsplash.com/photo-1524317283852-75bfd3a14ff5?w=400&h=300&fit=crop',
    alt: 'Manhole cleaning',
  },
  {
    src: 'https://images.unsplash.com/photo-1618828665011-0bbb4f495dab?w=400&h=300&fit=crop',
    alt: 'Team at work',
  },
];

export default function Home() {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      {/* <section className="relative bg-gradient-to-br from-blue-50 to-green-50 py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              24/7 Septic Tank Cleaning Services{' '}
              <span className="text-green-600">in Hyderabad</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
              Quick response, affordable pricing, professional team. Available 24/7 for all your
              septic and drainage needs.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:8374254251"
                className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-blue-700 transition-colors"
              >
                <FaPhoneAlt className="h-5 w-5" />
                Call Now
              </a>
              <a
                href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20assistance."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-green-700 transition-colors"
              >
                <FaWhatsapp className="h-5 w-5" />
                WhatsApp Now
              </a>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-700">
              <span className="flex items-center gap-2">
                <FaCheckCircle className="h-5 w-5 text-green-600" />
                24/7 Emergency Service
              </span>
              <span className="flex items-center gap-2">
                <FaCheckCircle className="h-5 w-5 text-green-600" />
                Fast Response
              </span>
              <span className="flex items-center gap-2">
                <FaCheckCircle className="h-5 w-5 text-green-600" />
                Affordable Pricing
              </span>
              <span className="flex items-center gap-2">
                <FaCheckCircle className="h-5 w-5 text-green-600" />
                Professional Team
              </span>
            </div>
          </div>
        </div>
      </section> */}

      <section className="relative py-20 md:py-32">
  {/* Background Image */}
  <div
    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1600&h=800&fit=crop')",
    }}
  >
    {/* Dark Overlay for better text contrast */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 to-green-900/70"></div>
  </div>

  {/* Content */}
  <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="text-center">
      <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
        24/7 Septic Tank Cleaning Services{' '}
        <span className="text-green-300">in Hyderabad</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
        Quick response, affordable pricing, professional team. Available 24/7 for all your
        septic and drainage needs.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="tel:8374254251"
          className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-blue-700 transition-colors"
        >
          <FaPhoneAlt className="h-5 w-5" />
          Call Now
        </a>
        <a
          href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20assistance."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-green-700 transition-colors"
        >
          <FaWhatsapp className="h-5 w-5" />
          WhatsApp Now
        </a>
      </div>

      {/* Trust Badges */}
      <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-white">
        <span className="flex items-center gap-2">
          <FaCheckCircle className="h-5 w-5 text-green-400" />
          24/7 Emergency Service
        </span>
        <span className="flex items-center gap-2">
          <FaCheckCircle className="h-5 w-5 text-green-400" />
          Fast Response
        </span>
        <span className="flex items-center gap-2">
          <FaCheckCircle className="h-5 w-5 text-green-400" />
          Affordable Pricing
        </span>
        <span className="flex items-center gap-2">
          <FaCheckCircle className="h-5 w-5 text-green-400" />
          Professional Team
        </span>
      </div>
    </div>
  </div>
</section>

      {/* About Us Section */}
      {/* <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">About Us</h2>
            <div className="mt-4 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
          </div>
          <div className="mt-12 max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-600 leading-relaxed">
              RK Septic Tank Cleaning is a trusted service provider in Hyderabad offering
              professional septic and drainage cleaning services with modern equipment and
              experienced staff. We are available <strong className="text-green-600">24/7</strong>{' '}
              for emergency services. Our mission is to deliver fast, reliable, and hygienic
              solutions to keep your septic systems running smoothly.
            </p>
          </div>
        </div>
      </section> */}

      {/* Services Section */}
      <Services/>
      {/* <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Services</h2>
            <div className="mt-4 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Comprehensive septic and drainage solutions tailored to your needs
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600 mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{service.name}</h3>
                  <p className="mt-2 text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* Gallery Section */}
      {/* <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Work Gallery</h2>
            <div className="mt-4 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              See how we keep Hyderabad clean – professional, efficient, and reliable
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg shadow-md group aspect-video"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>

         
          <p className="mt-6 text-center text-sm text-gray-500">
            * Actual work images available upon request. Contact us to see our recent projects.
          </p>
        </div>
      </section> */}

      {/* Contact Section */}
      <section className="py-16 bg-blue-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Get In Touch</h2>
            <div className="mt-4 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              We're available 24/7 – call, WhatsApp, or visit us
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <FaPhoneAlt className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Call Us</h3>
                  <a href="tel:8374254251" className="text-blue-600 hover:underline">
                    8374254251
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <FaWhatsapp className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">WhatsApp</h3>
                  <a
                    href="https://wa.me/918374254251"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:underline"
                  >
                    8374254251
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <FaEnvelope className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                  <a
                    href="mailto:Hyderabadtelanganaseptictank@gmail.com"
                    className="text-blue-600 hover:underline break-all"
                  >
                    Hyderabadtelanganaseptictank@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <FaMapMarkerAlt className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Visit Us</h3>
                  <address className="not-italic text-gray-600">
                    Phase-3, Road No: 4, Vinayaka Hills, Tirumala Nagar,
                    <br />
                    Vignanapuri Teachers Colony, B.N Reddy Nagar, Almasguda,
                    <br />
                    Hyderabad, Telangana 500112
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <FaClock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Working Hours</h3>
                  <p className="text-gray-600">24/7 – Always Open</p>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="rounded-lg overflow-hidden shadow-lg h-80 lg:h-auto">
              <iframe
                src="https://maps.google.com/maps?q=Phase-3%2C%20Road%20No%3A%204%2C%20Vinayaka%20Hills%2C%20Tirumala%20Nagar%2C%20Vignanapuri%20Teachers%20Colony%2C%20B.N%20Reddy%20Nagar%2C%20Almasguda%2C%20Hyderabad%2C%20Telangana%20500112&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="min-h-[300px]"
                title="RK Septic Tank Cleaning Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Strip */}
      {/* <section className="bg-green-700 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Need Emergency Septic Service?
          </h2>
          <p className="mt-2 text-green-100">We're just a call away – 24/7 response</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="tel:8374254251"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-base font-semibold text-green-700 shadow-md hover:bg-gray-100 transition-colors"
            >
              <FaPhoneAlt className="h-5 w-5" />
              Call Now
            </a>
            <a
              href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20emergency%20service."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-green-800 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-green-900 transition-colors"
            >
              <FaWhatsapp className="h-5 w-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </section> */}
      <Cta/>
    </main>
  );
}