// components/CTA.tsx
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

interface CTAProps {
  title?: string;
  subtitle?: string;
  buttonTextCall?: string;
  buttonTextWhatsApp?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
  gradient?: string; // optional custom gradient class
}

export default function CTA({
  title = "Need Emergency Septic Service?",
  subtitle = "We're just a call away – 24/7 response",
  buttonTextCall = "Call Now",
  buttonTextWhatsApp = "WhatsApp",
  phoneNumber = "8374254251",
  whatsappNumber = "918374254251",
  whatsappMessage = "Hello RK Septic Tank Cleaning, I need emergency service.",
  gradient = "bg-gradient-to-r from-blue-700 via-blue-600 to-green-600",
}: CTAProps) {
  return (
    <section className={`${gradient} py-12 relative overflow-hidden`}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white"></div>
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-white"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
          {title}
        </h2>
        <p className="mt-2 text-blue-100 text-lg">{subtitle}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href={`tel:${phoneNumber}`}
            className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-base font-semibold text-blue-700 shadow-md hover:bg-gray-100 transition-all hover:scale-105"
          >
            <FaPhoneAlt className="h-5 w-5" />
            {buttonTextCall}
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-green-700 transition-all hover:scale-105"
          >
            <FaWhatsapp className="h-5 w-5" />
            {buttonTextWhatsApp}
          </a>
        </div>
      </div>
    </section>
  );
}