// app/about/page.tsx
import {
  FaTrophy,
  FaClock,
  FaUsers,
  FaLeaf,
  FaShieldAlt,
  FaTools,
  FaPhoneAlt,
  FaWhatsapp,
  FaCheckCircle,
} from 'react-icons/fa';
import Cta from '@/Components/Home/cta'
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-700 to-green-700 py-20 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            About <span className="text-green-300">RK Septic Tank Cleaning</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            Your trusted partner for professional septic and drainage services in Hyderabad
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Left column - Text */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Who We Are</h2>
              <div className="mt-2 h-1 w-20 bg-green-600 rounded-full"></div>
              <p className="mt-6 text-gray-600 leading-relaxed">
                RK Septic Tank Cleaning is a locally owned and operated company based in Hyderabad,
                Telangana. We specialize in complete septic tank cleaning, desludging, drainage
                cleaning, and sewage management. With years of hands-on experience, we have built a
                reputation for reliability, professionalism, and affordability.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Our team is available <strong className="text-green-600">24 hours a day, 7 days a week</strong>,
                ready to handle emergencies and routine maintenance alike. We use modern vacuum
                machines, eco-friendly disposal methods, and follow all safety protocols to ensure
                the job is done right the first time.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Whether you need a one-time cleaning or regular maintenance for your septic system,
                RK Septic Tank Cleaning is here to help. We serve residential, commercial, and
                industrial clients across Hyderabad.
              </p>

              {/* Mission & Vision */}
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-lg bg-blue-50 p-5">
                  <h3 className="text-xl font-semibold text-blue-800">Our Mission</h3>
                  <p className="mt-2 text-gray-600">
                    To deliver fast, hygienic, and affordable septic solutions that protect public
                    health and the environment.
                  </p>
                </div>
                <div className="rounded-lg bg-green-50 p-5">
                  <h3 className="text-xl font-semibold text-green-800">Our Vision</h3>
                  <p className="mt-2 text-gray-600">
                    To become Hyderabad’s most trusted name in septic and drainage cleaning through
                    excellence and integrity.
                  </p>
                </div>
              </div>
            </div>

            {/* Right column - Image placeholder */}
            <div className="relative h-80 overflow-hidden rounded-xl shadow-xl lg:h-auto">
              <Image
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&h=600&fit=crop"
                alt="RK Septic Tank Cleaning team at work"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-4">
                <p className="text-white text-sm font-medium">Professional team | Modern equipment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Why Choose Us</h2>
            <div className="mt-2 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              What makes RK Septic Tank Cleaning the right choice for your property
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FaClock,
                title: '24/7 Emergency Service',
                desc: 'We answer calls any time, day or night. No extra charges for after-hours.',
              },
              {
                icon: FaTools,
                title: 'Modern Equipment',
                desc: 'High-powered vacuum pumps, CCTV inspection, and eco-friendly disposal.',
              },
              {
                icon: FaUsers,
                title: 'Experienced Team',
                desc: 'Trained professionals who handle every job with care and safety.',
              },
              {
                icon: FaShieldAlt,
                title: 'Fully Insured',
                desc: 'Liability insurance for your peace of mind.',
              },
              {
                icon: FaLeaf,
                title: 'Eco-Friendly Practices',
                desc: 'Proper faecal sludge management and environmental compliance.',
              },
              {
                icon: FaTrophy,
                title: 'Affordable Pricing',
                desc: 'Transparent quotes with no hidden fees. Quality service at fair rates.',
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="rounded-xl bg-white p-6 shadow-md transition-shadow hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-gray-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats / Achievements */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            {[
              { number: '500+', label: 'Projects Completed' },
              { number: '98%', label: 'Customer Satisfaction' },
              { number: '15+', label: 'Service Vehicles' },
              { number: '24/7', label: 'Availability' },
            ].map((stat, idx) => (
              <div key={idx} className="rounded-lg bg-blue-50 p-6">
                <p className="text-3xl font-bold text-blue-700">{stat.number}</p>
                <p className="mt-1 text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Core Values (optional) */}
      <section className="bg-green-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
          <div className="mt-2 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                <FaCheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">Reliability</h3>
              <p className="mt-2 text-gray-600">
                We show up on time and complete the job as promised.
              </p>
            </div>
            <div>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                <FaCheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">Transparency</h3>
              <p className="mt-2 text-gray-600">
                Clear pricing and honest recommendations – no surprises.
              </p>
            </div>
            <div>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                <FaCheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">Quality</h3>
              <p className="mt-2 text-gray-600">
                Thorough cleaning using the best equipment and techniques.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Contact */}

      <Cta
  title="Ready to schedule a service?" 
  subtitle="Get a free quote today – no obligations."
  buttonTextCall="Call for Quote"
  whatsappMessage="Hello, I'd like to request a quote for septic tank cleaning."
/>

      {/* <section className="py-16 bg-blue-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to schedule a service?
          </h2>
          <p className="mt-2 text-blue-100">Call or WhatsApp us – we respond immediately.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="tel:8374254251"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-base font-semibold text-blue-700 shadow-md hover:bg-gray-100 transition-colors"
            >
              <FaPhoneAlt className="h-5 w-5" />
              Call Now
            </a>
            <a
              href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20have%20a%20question%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-green-700 transition-colors"
            >
              <FaWhatsapp className="h-5 w-5" />
              WhatsApp Us
            </a>
          </div>
          <p className="mt-4 text-sm text-blue-100">
            Or email us at{' '}
            <a href="mailto:Hyderabadtelanganaseptictank@gmail.com" className="underline">
              Hyderabadtelanganaseptictank@gmail.com
            </a>
          </p>
        </div>
      </section> */}
    </main>
  );
}


