// // app/services/page.tsx
// import {
//   FaTrashAlt,
//   FaPumpSoap,
//   FaWater,
//   FaRecycle,
//   FaIndustry,
//   FaWrench,
//   FaBroom,
//   FaHardHat,
//   FaSoap,
//   FaPhoneAlt,
//   FaWhatsapp,
// } from 'react-icons/fa';

// // Service data (matching prompt exactly)
// const services = [
//   {
//     name: 'Septic Tank Cleaning',
//     description: 'Complete cleaning to remove waste and maintain hygiene',
//     icon: FaTrashAlt,
//   },
//   {
//     name: 'Septic Tank Pumping',
//     description: 'Safe removal of sludge using advanced vacuum machines',
//     icon: FaPumpSoap,
//   },
//   {
//     name: 'Desludging',
//     description: 'Efficient removal of accumulated sludge from tanks',
//     icon: FaWater,
//   },
//   {
//     name: 'Faecal Sludge Management',
//     description: 'Proper disposal and eco-friendly handling',
//     icon: FaRecycle,
//   },
//   {
//     name: 'Vacuum / Machine Pumping',
//     description: 'High-powered machines for fast service',
//     icon: FaIndustry,
//   },
//   {
//     name: 'Septic System Maintenance',
//     description: 'Regular inspection and maintenance services',
//     icon: FaWrench,
//   },
//   {
//     name: 'Drainage Cleaning Services',
//     description: 'Clearing blocked drains and pipelines',
//     icon: FaBroom,
//   },
//   {
//     name: 'Sewage Cleaning',
//     description: 'Cleaning sewage lines and preventing overflow',
//     icon: FaWater,
//   },
//   {
//     name: 'Manhole Cleaning',
//     description: 'Safe and thorough manhole cleaning services',
//     icon: FaHardHat,
//   },
//   {
//     name: 'Septic Tank Unclogging',
//     description: 'Removing blockages quickly',
//     icon: FaPumpSoap,
//   },
//   {
//     name: 'Deep Cleaning',
//     description: 'Intensive cleaning for heavily used tanks',
//     icon: FaSoap,
//   },
// ];

// export default function ServicesPage() {
//   return (
//     <main className="bg-white">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-blue-700 to-green-700 py-20 text-white">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
//           <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
//             Our <span className="text-green-300">Services</span>
//           </h1>
//           <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
//             Comprehensive septic and drainage solutions for residential, commercial, and industrial
//             needs in Hyderabad
//           </p>
//         </div>
//       </section>

//       {/* Services List */}
//       <section className="py-16">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
//               What We Offer
//             </h2>
//             <div className="mt-2 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
//             <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//               Fast, reliable, and affordable – all services available 24/7
//             </p>
//           </div>

//           <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
//             {services.map((service, index) => {
//               const Icon = service.icon;
//               return (
//                 <div
//                   key={index}
//                   className="group rounded-xl bg-white p-6 shadow-md transition-all hover:shadow-lg border border-gray-100"
//                 >
//                   <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
//                     <Icon className="h-7 w-7" />
//                   </div>
//                   <h3 className="mt-4 text-xl font-semibold text-gray-900">
//                     {service.name}
//                   </h3>
//                   <p className="mt-2 text-gray-600">{service.description}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Why Our Services Stand Out */}
//       <section className="bg-blue-50 py-16">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
//               Why Choose Our Services?
//             </h2>
//             <div className="mt-2 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
//           </div>
//           <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
//             <div className="text-center">
//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
//                 <FaPhoneAlt className="h-8 w-8 text-green-600" />
//               </div>
//               <h3 className="mt-4 text-xl font-semibold text-gray-900">24/7 Availability</h3>
//               <p className="mt-2 text-gray-600">
//                 Emergencies don't wait – neither do we. Call anytime, day or night.
//               </p>
//             </div>
//             <div className="text-center">
//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
//                 <FaWrench className="h-8 w-8 text-green-600" />
//               </div>
//               <h3 className="mt-4 text-xl font-semibold text-gray-900">Modern Equipment</h3>
//               <p className="mt-2 text-gray-600">
//                 Advanced vacuum trucks and eco-friendly disposal methods.
//               </p>
//             </div>
//             <div className="text-center">
//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
//                 <FaTrashAlt className="h-8 w-8 text-green-600" />
//               </div>
//               <h3 className="mt-4 text-xl font-semibold text-gray-900">Affordable Pricing</h3>
//               <p className="mt-2 text-gray-600">
//                 Transparent quotes with no hidden fees. Quality service at fair rates.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Pricing / CTA */}
//       <section className="py-16 bg-white">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
//             Need a service right now?
//           </h2>
//           <p className="mt-2 text-gray-600">
//             Call or WhatsApp us for an instant quote and fast dispatch.
//           </p>
//           <div className="mt-6 flex flex-wrap justify-center gap-4">
//             <a
//               href="tel:8374254251"
//               className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-blue-700 transition-colors"
//             >
//               <FaPhoneAlt className="h-5 w-5" />
//               Call Now
//             </a>
//             <a
//               href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20details%20about%20your%20services."
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-2 rounded-md bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-green-700 transition-colors"
//             >
//               <FaWhatsapp className="h-5 w-5" />
//               WhatsApp Us
//             </a>
//           </div>
//           <p className="mt-4 text-sm text-gray-500">
//             Or email:{' '}
//             <a
//               href="mailto:Hyderabadtelanganaseptictank@gmail.com"
//               className="text-blue-600 hover:underline"
//             >
//               Hyderabadtelanganaseptictank@gmail.com
//             </a>
//           </p>
//         </div>
//       </section>
//     </main>
//   );
// }


// app/services/page.tsx
import {
  FaTrashAlt,
  FaPumpSoap,
  FaWater,
  FaRecycle,
  FaIndustry,
  FaWrench,
  FaBroom,
  FaHardHat,
  FaSoap,
  FaPhoneAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import Services from '@/Components/Home/services'

// Service data (matching prompt exactly)
// const services = [
//   {
//     name: 'Septic Tank Cleaning',
//     description: 'Complete cleaning to remove waste and maintain hygiene',
//     icon: FaTrashAlt,
//   },
//   {
//     name: 'Septic Tank Pumping',
//     description: 'Safe removal of sludge using advanced vacuum machines',
//     icon: FaPumpSoap,
//   },
//   {
//     name: 'Desludging',
//     description: 'Efficient removal of accumulated sludge from tanks',
//     icon: FaWater,
//   },
//   {
//     name: 'Faecal Sludge Management',
//     description: 'Proper disposal and eco-friendly handling',
//     icon: FaRecycle,
//   },
//   {
//     name: 'Vacuum / Machine Pumping',
//     description: 'High-powered machines for fast service',
//     icon: FaIndustry,
//   },
//   {
//     name: 'Septic System Maintenance',
//     description: 'Regular inspection and maintenance services',
//     icon: FaWrench,
//   },
//   {
//     name: 'Drainage Cleaning Services',
//     description: 'Clearing blocked drains and pipelines',
//     icon: FaBroom,
//   },
//   {
//     name: 'Sewage Cleaning',
//     description: 'Cleaning sewage lines and preventing overflow',
//     icon: FaWater,
//   },
//   {
//     name: 'Manhole Cleaning',
//     description: 'Safe and thorough manhole cleaning services',
//     icon: FaHardHat,
//   },
//   {
//     name: 'Septic Tank Unclogging',
//     description: 'Removing blockages quickly',
//     icon: FaPumpSoap,
//   },
//   {
//     name: 'Deep Cleaning',
//     description: 'Intensive cleaning for heavily used tanks',
//     icon: FaSoap,
//   },
// ];

export default function ServicesPage() {
  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-green-700 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Our <span className="text-green-300">Services</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            Comprehensive septic and drainage solutions for residential, commercial, and industrial
            needs in Hyderabad
          </p>
        </div>
      </section>

      {/* Services List */}
      {/* <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              What We Offer
            </h2>
            <div className="mt-2 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Fast, reliable, and affordable – all services available 24/7
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group rounded-xl bg-white p-6 shadow-md transition-all hover:shadow-lg border border-gray-100"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-gray-900">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}
      <Services/>

      {/* Why Our Services Stand Out */}
      {/* <section className="bg-blue-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Why Choose Our Services?
            </h2>
            <div className="mt-2 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                <FaPhoneAlt className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">24/7 Availability</h3>
              <p className="mt-2 text-gray-600">
                Emergencies don't wait – neither do we. Call anytime, day or night.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                <FaWrench className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">Modern Equipment</h3>
              <p className="mt-2 text-gray-600">
                Advanced vacuum trucks and eco-friendly disposal methods.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                <FaTrashAlt className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">Affordable Pricing</h3>
              <p className="mt-2 text-gray-600">
                Transparent quotes with no hidden fees. Quality service at fair rates.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Pricing / CTA */}
      {/* <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Need a service right now?
          </h2>
          <p className="mt-2 text-gray-600">
            Call or WhatsApp us for an instant quote and fast dispatch.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="tel:8374254251"
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-blue-700 transition-colors"
            >
              <FaPhoneAlt className="h-5 w-5" />
              Call Now
            </a>
            <a
              href="https://wa.me/918374254251?text=Hello%20RK%20Septic%20Tank%20Cleaning%2C%20I%20need%20details%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-green-700 transition-colors"
            >
              <FaWhatsapp className="h-5 w-5" />
              WhatsApp Us
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Or email:{' '}
            <a
              href="mailto:Hyderabadtelanganaseptictank@gmail.com"
              className="text-blue-600 hover:underline"
            >
              Hyderabadtelanganaseptictank@gmail.com
            </a>
          </p>
        </div>
      </section> */}
    </main>
  );
}