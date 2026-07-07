// // components/Services.tsx
// import Image from 'next/image';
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
// } from 'react-icons/fa';

// // Service data with images
// const services = [
//   {
//     name: 'Septic Tank Cleaning',
//     description: 'Complete cleaning to remove waste and maintain hygiene',
//     icon: FaTrashAlt,
//     image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Septic Tank Pumping',
//     description: 'Safe removal of sludge using advanced vacuum machines',
//     icon: FaPumpSoap,
//     image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Desludging',
//     description: 'Efficient removal of accumulated sludge from tanks',
//     icon: FaWater,
//     image: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Faecal Sludge Management',
//     description: 'Proper disposal and eco-friendly handling',
//     icon: FaRecycle,
//     image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Vacuum / Machine Pumping',
//     description: 'High-powered machines for fast service',
//     icon: FaIndustry,
//     image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Septic System Maintenance',
//     description: 'Regular inspection and maintenance services',
//     icon: FaWrench,
//     image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Drainage Cleaning Services',
//     description: 'Clearing blocked drains and pipelines',
//     icon: FaBroom,
//     image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Sewage Cleaning',
//     description: 'Cleaning sewage lines and preventing overflow',
//     icon: FaWater,
//     image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Manhole Cleaning',
//     description: 'Safe and thorough manhole cleaning services',
//     icon: FaHardHat,
//     image: 'https://images.unsplash.com/photo-1618828665011-0bbb4f495dab?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Septic Tank Unclogging',
//     description: 'Removing blockages quickly',
//     icon: FaPumpSoap,
//     image: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=400&h=250&fit=crop',
//   },
//   {
//     name: 'Deep Cleaning',
//     description: 'Intensive cleaning for heavily used tanks',
//     icon: FaSoap,
//     image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&h=250&fit=crop',
//   },
// ];

// export default function Services() {
//   return (
//     <section className="py-16 bg-gray-50">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="text-center">
//           <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Services</h2>
//           <div className="mt-4 h-1 w-20 bg-green-600 mx-auto rounded-full"></div>
//           <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//             Comprehensive septic and drainage solutions tailored to your needs
//           </p>
//         </div>

//         <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
//           {services.map((service, index) => {
//             const Icon = service.icon;
//             return (
//               <div
//                 key={index}
//                 className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-100 flex flex-col"
//               >
//                 {/* Service Image */}
//                 <div className="relative h-48 w-full overflow-hidden bg-gray-200">
//                   <Image
//                     src={service.image}
//                     alt={service.name}
//                     fill
//                     className="object-cover transition-transform duration-300 group-hover:scale-105"
//                     sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                   />
//                 </div>
//                 {/* Content */}
//                 <div className="p-6">
//                   <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600 mb-4">
//                     <Icon className="h-6 w-6" />
//                   </div>
//                   <h3 className="text-xl font-semibold text-gray-900">{service.name}</h3>
//                   <p className="mt-2 text-gray-600">{service.description}</p>
//                 </div>

//                 <div className='border-2 h-14 w-4/5 justify-center items-center bg-green-400 rounded-2xl hover:scale-105'>
//                     <button className='flex justify-center items-center'>
//                         whatsaapp
//                     </button>
//                     </div>
                
//               </div>
              
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


// components/Services.tsx
import Image from 'next/image';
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
  FaWhatsapp,
} from 'react-icons/fa';

// Service data with images
const services = [
  {
    name: 'Septic Tank Cleaning',
    description: 'Complete cleaning to remove waste and maintain hygiene',
    icon: FaTrashAlt,
    // image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=250&fit=crop',
    image: '/Services/Septic Tank Cleaning .jpg',
  },
  {
    name: 'Septic Tank Pumping',
    description: 'Safe removal of sludge using advanced vacuum machines',
    icon: FaPumpSoap,
    // image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=250&fit=crop',
    image: '/Services/Septic Tank Pumping.jpg',
  },
  {
    name: 'Desludging',
    description: 'Efficient removal of accumulated sludge from tanks',
    icon: FaWater,
    // image: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=400&h=250&fit=crop',
    image: '/Services/Desludging.jpg',
  },
  {
    name: 'Faecal Sludge Management',
    description: 'Proper disposal and eco-friendly handling',
    icon: FaRecycle,
    // image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=250&fit=crop',
    image: '/Services/Faecal Sludge Management.jpg',
  },
  {
    name: 'Vacuum / Machine Pumping',
    description: 'High-powered machines for fast service',
    icon: FaIndustry,
    // image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=250&fit=crop',
    image: '/Services/Vacuum  Machine Pumping.jpg',
  },
  {
    name: 'Septic System Maintenance',
    description: 'Regular inspection and maintenance services',
    icon: FaWrench,
    // image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=400&h=250&fit=crop',
    image: '/Services/Septic System Maintenance.jpg',
  },
  {
    name: 'Drainage Cleaning Services',
    description: 'Clearing blocked drains and pipelines',
    icon: FaBroom,
    // image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400&h=250&fit=crop',
    image: '/Services/Drainage Cleaning.jpg',
  },
  {
    name: 'Sewage Cleaning',
    description: 'Cleaning sewage lines and preventing overflow',
    icon: FaWater,
    // image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=250&fit=crop',
    image: '/Services/Sewage Cleaning.jpg',
  },
  {
    name: 'Manhole Cleaning',
    description: 'Safe and thorough manhole cleaning services',
    icon: FaHardHat,
    // image: 'https://images.unsplash.com/photo-1618828665011-0bbb4f495dab?w=400&h=250&fit=crop',
    image: '/Services/Manhole Cleaning.jpg',
  },
  {
    name: 'Septic Tank Unclogging',
    description: 'Removing blockages quickly',
    icon: FaPumpSoap,
    // image: 'https://images.unsplash.com/photo-1605152276897-4f618f831968?w=400&h=250&fit=crop',
    image: '/Services/Septic Tank Unclogging.jpg',
  },
  {
    name: 'Deep Cleaning',
    description: 'Intensive cleaning for heavily used tanks',
    icon: FaSoap,
    // image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&h=250&fit=crop',
    image: '/Services/Deep Cleaning.jpg',
  },
];

export default function Services() {
  // Helper to create WhatsApp message with service name
  const getWhatsAppLink = (serviceName: string) => {
    const message = `Hello RK Septic Tank Cleaning, I need information about "${serviceName}". Please provide details and pricing.`;
    return `https://wa.me/918374254251?text=${encodeURIComponent(message)}`;
  };

  return (
    <section className="py-16 bg-gray-50">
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
                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-100 flex flex-col h-full"
              >
                {/* Service Image */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                {/* Content - grows to push button down */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600 mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{service.name}</h3>
                  <p className="mt-2 text-gray-600 flex-grow">{service.description}</p>
                  {/* WhatsApp Button - always at bottom */}
                  <div className="mt-4">
                    <a
                      href={getWhatsAppLink(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition-colors"
                    >
                      <FaWhatsapp className="h-4 w-4" />
                      Inquire on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}