// app/contact/page.tsx
'use client';

import { useState } from 'react';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaCheckCircle,
} from 'react-icons/fa';
import Cta from '@/Components/Home/cta'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission (replace with actual API endpoint)
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Form submitted:', formData);
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', phone: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const socialLinks = [
    { name: 'Facebook', icon: FaFacebookF, href: 'https://facebook.com/#' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://instagram.com/#' },
    { name: 'Twitter', icon: FaTwitter, href: 'https://twitter.com/#' },
    { name: 'YouTube', icon: FaYoutube, href: 'https://youtube.com/#' },
  ];

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-green-700 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Contact <span className="text-green-300">Us</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            We're available 24/7 – reach out anytime for emergency service or inquiries
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Left Column - Contact Details */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Get in Touch</h2>
              <div className="mt-2 h-1 w-16 bg-green-600 rounded-full"></div>
              <p className="mt-4 text-gray-600">
                Have a question or need immediate assistance? Contact us through any of the
                channels below.
              </p>

              <div className="mt-8 space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <FaPhoneAlt className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Call Us</h3>
                    <a href="tel:8374254251" className="text-blue-600 hover:underline">
                      8374254251
                    </a>
                    <p className="text-sm text-gray-500">24/7 Emergency support</p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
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
                    <p className="text-sm text-gray-500">Chat with us instantly</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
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
                    <p className="text-sm text-gray-500">We respond within 2 hours</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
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

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <FaClock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Working Hours</h3>
                    <p className="text-gray-600">24/7 – Always Open</p>
                    <p className="text-sm text-gray-500">Including weekends & holidays</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Follow Us</h3>
                <div className="mt-3 flex space-x-4">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-green-600 hover:text-white"
                        aria-label={item.name}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div>
              <div className="rounded-xl bg-gray-50 p-6 shadow-md">
                <h2 className="text-2xl font-bold text-gray-900">Send Us a Message</h2>
                <div className="mt-2 h-1 w-16 bg-green-600 rounded-full"></div>
                <p className="mt-4 text-gray-600">
                  Fill out the form and we'll get back to you as soon as possible.
                </p>

                {isSubmitted && (
                  <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-100 p-3 text-green-700">
                    <FaCheckCircle className="h-5 w-5" />
                    <span>Thank you! Your message has been sent.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                      Message / Service Required *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://maps.google.com/maps?q=Phase-3%2C%20Road%20No%3A%204%2C%20Vinayaka%20Hills%2C%20Tirumala%20Nagar%2C%20Vignanapuri%20Teachers%20Colony%2C%20B.N%20Reddy%20Nagar%2C%20Almasguda%2C%20Hyderabad%2C%20Telangana%20500112&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="RK Septic Tank Cleaning Location"
              className="w-full"
            ></iframe>
          </div>
          <div className="mt-4 text-center">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Phase-3%2C+Road+No%3A+4%2C+Vinayaka+Hills%2C+Tirumala+Nagar%2C+Vignanapuri+Teachers+Colony%2C+B.N+Reddy+Nagar%2C+Almasguda%2C+Hyderabad%2C+Telangana+500112"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-green-600 hover:underline"
            >
              Get Directions via Google Maps →
            </a>
          </div>
        </div>
      </section>

      {/* CTA Strip */}

      <Cta
      title="Need a specific service?" 
      subtitle="Tell us what you need – we respond within minutes."
      buttonTextCall="Call Us"
      buttonTextWhatsApp="Chat on WhatsApp"
      bgColor="bg-blue-700"
    />

      {/* <section className="bg-blue-700 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white">Emergency? Call us now.</h2>
          <p className="mt-2 text-blue-100">We're ready to help 24/7 – no extra charges.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="tel:8374254251"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-base font-semibold text-blue-700 shadow-md hover:bg-gray-100 transition-colors"
            >
              <FaPhoneAlt className="h-5 w-5" />
              Call Now
            </a>
            <a
              href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20emergency%20service."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-green-700 transition-colors"
            >
              <FaWhatsapp className="h-5 w-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </section> */}
    </main>
  );
}

