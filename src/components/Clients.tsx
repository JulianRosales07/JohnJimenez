import React, { useEffect, useRef, useState } from "react";
import { Globe, MapPin, Building2, Sparkles, ShoppingBag, X } from "lucide-react";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from '../context/TranslationContext';

gsap.registerPlugin(ScrollTrigger);

const Clients: React.FC = () => {
  const { t } = useTranslation();
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const countriesGridRef = useRef<HTMLDivElement>(null);



  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animación del título y subtítulo
      gsap.fromTo([titleRef.current, subtitleRef.current],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animación de los países
      gsap.fromTo(countriesGridRef.current?.querySelectorAll('.country-card') || [],
        { opacity: 0, scale: 0.8, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: countriesGridRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Animaciones de hover
      const countryCards = countriesGridRef.current?.querySelectorAll('.country-card');
      countryCards?.forEach(card => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { scale: 1.05, y: -5, duration: 0.3, ease: "power2.out" });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { scale: 1, y: 0, duration: 0.3, ease: "power2.out" });
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Efecto para aplicar estilos de scrollbar personalizados
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .custom-modal-scrollbar::-webkit-scrollbar {
        width: 8px;
      }
      
      .custom-modal-scrollbar::-webkit-scrollbar-track {
        background: rgba(19, 43, 60, 0.05);
        border-radius: 10px;
        margin: 8px 0;
      }
      
      .custom-modal-scrollbar::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, rgba(19, 43, 60, 0.6) 0%, rgba(19, 43, 60, 0.4) 100%);
        border-radius: 10px;
        border: 1px solid rgba(19, 43, 60, 0.1);
        transition: all 0.3s ease;
      }
      
      .custom-modal-scrollbar::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, rgba(19, 43, 60, 0.8) 0%, rgba(19, 43, 60, 0.6) 100%);
        transform: scale(1.1);
      }
      
      .custom-modal-scrollbar::-webkit-scrollbar-thumb:active {
        background: linear-gradient(180deg, rgb(19, 43, 60) 0%, rgba(19, 43, 60, 0.8) 100%);
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const countries = [
    {
      name: "Colombia",
      code: "CO",
      flag: "🇨🇴",
      clients: [
        { name: "Mario Hernández", industry: "Moda y Accesorios", logo: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400" },
        { name: "Perfek", industry: "Belleza y Cuidado", logo: "https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=400" },
        { name: "Lexius Digital Media", industry: "Medios Digitales", logo: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400" }
      ]
    },
    {
      name: "México",
      code: "MX",
      flag: "🇲🇽",
      clients: [
        { name: "BeTrep", industry: "Tecnología", logo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400" },
        { name: "EXCITED", industry: "Innovación Digital", logo: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=400" }
      ]
    },
    {
      name: "Estados Unidos",
      code: "US",
      flag: "🇺🇸",
      clients: [
        { name: "IVERUS", industry: "Consultoría Tecnológica", logo: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400" },
        { name: "Los Navegantes Agencia", industry: "Marketing Digital", logo: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400" },
        { name: "L.A. Girl Cosmetics", industry: "Cosméticos", logo: "https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=400" }
      ]
    },
    { name: "Panamá", code: "PA", flag: "🇵🇦", clients: [] },
    { name: "Chile", code: "CL", flag: "🇨🇱", clients: [] },
    { name: "Brasil", code: "BR", flag: "🇧🇷", clients: [] },
    { name: "España", code: "ES", flag: "🇪🇸", clients: [] },
  ];

  const openCountryModal = (countryName: string) => {
    setSelectedCountry(countryName);
  };

  const closeModal = () => {
    setSelectedCountry(null);
  };

  // Efecto para controlar el scroll del body cuando el modal está abierto
  useEffect(() => {
    if (selectedCountry) {
      // Prevenir scroll cuando el modal está abierto
      document.body.style.overflow = 'hidden';
    } else {
      // Restaurar scroll cuando el modal se cierra
      document.body.style.overflow = 'unset';
    }

    // Cleanup: restaurar scroll al desmontar el componente
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCountry]);

  const selectedCountryData = countries.find(c => c.name === selectedCountry);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-3xl sm:text-4xl font-bold text-[rgb(19,43,60)] mb-8">
            {t('clients.title')}
          </h2>
          <p ref={subtitleRef} className="text-xl text-[rgb(19,43,60)]/70 max-w-3xl mx-auto">
            {t('clients.subtitle')}
          </p>
        </div>

        {/* Countries Grid - Limpio y Compacto */}
        <div ref={countriesGridRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-6 max-w-5xl mx-auto">
          {countries.map((country, index) => (
            <div
              key={index}
              className={`country-card bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 border border-gray-100 group ${country.clients && country.clients.length > 0 ? 'cursor-pointer' : 'cursor-default'
                }`}
              onClick={() => {
                if (country.clients && country.clients.length > 0) {
                  openCountryModal(country.name);
                }
              }}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{country.flag}</div>
              <h4 className="font-semibold text-[rgb(19,43,60)] text-sm group-hover:text-[rgb(19,43,60)]/80 transition-colors">
                {country.name}
              </h4>
              {country.clients && country.clients.length > 0 && (
                <div className="mt-2 text-xs text-[rgb(19,43,60)]/50 group-hover:text-[rgb(19,43,60)]/70 transition-colors">
                  {country.clients.length} cliente{country.clients.length !== 1 ? 's' : ''}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Modal para mostrar clientes */}
        {selectedCountry && selectedCountryData && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeModal();
              }
            }}
          >
            <div
              className="bg-white rounded-3xl p-8 max-w-2xl w-full relative max-h-[80vh] overflow-y-auto animate-in fade-in zoom-in duration-300 custom-modal-scrollbar"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(19,43,60,0.3) rgba(19,43,60,0.05)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 text-[rgb(19,43,60)] hover:text-[rgb(19,43,60)]/70 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="text-center mb-8">
                <div className="text-6xl mb-4">{selectedCountryData.flag}</div>
                <h3 className="text-2xl font-bold text-[rgb(19,43,60)] mb-2">
                  {selectedCountryData.name}
                </h3>
                <p className="text-[rgb(19,43,60)]/60">
                  {t('clients.featured')}
                </p>
              </div>

              <div className="space-y-4">
                {selectedCountryData.clients?.map((client, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl p-4 border border-gray-100 hover:shadow-md transition-all duration-300"
                  >
                    <div className="relative w-16 h-16 bg-gradient-to-br from-[rgb(19,43,60)]/5 to-[rgb(19,43,60)]/10 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[rgb(19,43,60)] mb-1">
                        {client.name}
                      </h4>
                      <p className="text-[rgb(19,43,60)]/70 text-sm">
                        {client.industry}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Clients;