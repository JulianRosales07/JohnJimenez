import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  FileText,
  Search,
  Settings,
  GitBranch,
  Calendar,
  BarChart,
  X,
  Send,
  User,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";
import { useTranslation } from "../context/TranslationContext";

gsap.registerPlugin(ScrollTrigger);

interface PlanDetails {
  name: string;
  price: string;
  platforms: string;
  advertising: string;
  channelManagement: string;
  mediaPlan: string;
  reports: string;
  description: string;
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
}

const Pricing: React.FC = () => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesTitleRef = useRef<HTMLHeadingElement>(null);
  const plansRef = useRef<HTMLDivElement>(null);
  const disclaimerRef = useRef<HTMLParagraphElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanDetails | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
  });
  const [formErrors, setFormErrors] = useState<Partial<FormData>>({});

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init("43w4Ev35LE7Su1Vnf"); // Your public key
  }, []);

  // Control body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '15px'; // Compensate for scrollbar width
    } else {
      // Restore body scroll
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0px';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.paddingRight = '0px';
    };
  }, [isModalOpen]);

  const plansData: PlanDetails[] = [
    {
      name: "Personal Brand",
      price: "$1.249.900",
      platforms: "1 Plataforma de Pauta o Cuenta Digital (CD)",
      advertising: "Según presupuesto",
      channelManagement: "1 Cuenta Digital",
      mediaPlan: "1 Plan de Medios al mes",
      reports: "1 informe semanal",
      description: "Perfecto para emprendedores, influencers y profesionales que buscan construir su marca personal",
    },
    {
      name: "Premium",
      price: "$2.349.900",
      platforms: "2 plataformas de pauta (Google Ads + Meta) + email",
      advertising: "Según presupuesto",
      channelManagement: "2 Cuentas Digitales + email",
      mediaPlan: "1 Plan de Medios al mes",
      reports: "1 informe semanal",
      description: "Para empresas que buscan optimizar sus estrategias",
    },
    {
      name: "Platinum",
      price: "$3.349.900",
      platforms: "3 plataformas (Meta + Google Ads + TikTok) + email",
      advertising: "Según presupuesto",
      channelManagement: "3 Cuentas Digitales + email",
      mediaPlan: "1 Plan de Medios al mes",
      reports: "2 informes semanales",
      description: "Solución integral para empresas en crecimiento",
    },
    {
      name: "Advanced",
      price: "$5.249.900",
      platforms: "Todas las plataformas que requiera",
      advertising: "Según presupuesto",
      channelManagement: "Máximo 6 Cuentas Digitales",
      mediaPlan: "1 Plan de Medios al mes",
      reports: "2 informes semanales",
      description: "El plan más completo para empresas establecidas",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animación del título y subtítulo
      gsap.fromTo(
        [titleRef.current, subtitleRef.current],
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
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animación del título de servicios incluidos
      gsap.fromTo(
        servicesTitleRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: servicesTitleRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animación de los servicios incluidos
      gsap.fromTo(
        servicesRef.current?.children || [],
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: servicesRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animación de los planes de precios
      gsap.fromTo(
        plansRef.current?.children || [],
        { opacity: 0, y: 50, rotationX: 15 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: plansRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animación del disclaimer
      gsap.fromTo(
        disclaimerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: disclaimerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animaciones de hover para servicios
      const serviceItems = servicesRef.current?.children;
      if (serviceItems) {
        Array.from(serviceItems).forEach((item) => {
          item.addEventListener("mouseenter", () => {
            gsap.to(item, {
              scale: 1.05,
              y: -3,
              duration: 0.3,
              ease: "power2.out",
            });
          });
          item.addEventListener("mouseleave", () => {
            gsap.to(item, {
              scale: 1,
              y: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          });
        });
      }

      // Animaciones de hover para planes
      const planCards = plansRef.current?.children;
      if (planCards) {
        Array.from(planCards).forEach((card) => {
          card.addEventListener("mouseenter", () => {
            gsap.to(card, {
              scale: 1.03,
              y: -8,
              rotationY: 2,
              duration: 0.4,
              ease: "power2.out",
            });
          });
          card.addEventListener("mouseleave", () => {
            gsap.to(card, {
              scale: 1,
              y: 0,
              rotationY: 0,
              duration: 0.4,
              ease: "power2.out",
            });
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const includedServices = [
    { name: "Brief inicial", icon: <FileText size={16} /> },
    {
      name: "Estudio de referentes (benchmarking)",
      icon: <Search size={16} />,
    },
    { name: "Configuración de perfiles", icon: <Settings size={16} /> },
    { name: "Flujo de aprobación", icon: <GitBranch size={16} /> },
    { name: "Control de cambios", icon: <Settings size={16} /> },
    { name: "Publicación y calendarización", icon: <Calendar size={16} /> },
    { name: "Informes semanales", icon: <BarChart size={16} /> },
  ];

  const plans = [
    {
      name: "Personal Brand",
      price: "$1.249.900",
      description: "Perfecto para emprendedores, influencers y profesionales que buscan construir su marca personal",
      popular: false,
      isPersonal: true,
    },
    {
      name: "Premium",
      price: "$2.349.900",
      description: "Para empresas que buscan optimizar sus estrategias",
      popular: false,
      isPersonal: false,
    },
    {
      name: "Platinum",
      price: "$3.349.900",
      description: "Solución integral para empresas en crecimiento",
      popular: true,
      isPersonal: false,
    },
    {
      name: "Advanced",
      price: "$5.249.900",
      description: "El plan más completo para empresas establecidas",
      popular: false,
      isPersonal: false,
    },
  ];

  const openModal = (planName: string) => {
    const plan = plansData.find((p) => p.name === planName);
    if (plan) {
      setSelectedPlan(plan);
      setShowForm(false);
      setFormSubmitted(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        preferredDate: "",
        preferredTime: "",
      });
      setFormErrors({});
      setIsModalOpen(true);
      gsap.to(modalRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  const closeModal = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      scale: 0.8,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => setIsModalOpen(false),
    });
  };

  const handleConfirmSelection = () => {
    setShowForm(true);
  };

  // Function to validate corporate emails
  const isCorporateEmail = (email: string): boolean => {
    const personalDomains = [
      'gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'yahoo.es',
      'live.com', 'msn.com', 'aol.com', 'icloud.com', 'me.com', 'mac.com',
      'protonmail.com', 'tutanota.com', 'yandex.com', 'mail.ru'
    ];

    const domain = email.toLowerCase().split('@')[1];
    return !personalDomains.includes(domain);
  };

  // Check if current plan is corporate (not personal)
  const isCorporatePlan = (planName: string): boolean => {
    const plan = plans.find(p => p.name === planName);
    return plan ? !plan.isPersonal : false;
  };

  const validateForm = (): boolean => {
    const errors: Partial<FormData> = {};
    if (!formData.fullName.trim()) errors.fullName = "El nombre es requerido";

    if (!formData.email.trim()) {
      errors.email = "El correo es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "El correo no es válido";
    } else if (selectedPlan && isCorporatePlan(selectedPlan.name) && !isCorporateEmail(formData.email)) {
      errors.email = "Para planes empresariales se requiere un correo corporativo. No se aceptan correos de Gmail, Hotmail u otros proveedores gratuitos.";
    }

    if (!formData.phone.trim()) errors.phone = "El teléfono es requerido";
    if (!formData.preferredDate) errors.preferredDate = "La fecha es requerida";
    if (!formData.preferredTime) errors.preferredTime = "La hora es requerida";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const sendEmail = async (templateParams: any) => {
    try {
      // Primero enviar solo el email principal (a ti)
      const mainEmailResult = await emailjs.send(
        "service_zgori0t",    // Your service ID
        "template_f71x38g",   // Your main template ID
        templateParams,
        "43w4Ev35LE7Su1Vnf"   // Your public key
      );
      console.log("✅ Main email sent successfully:", mainEmailResult.text);

      // Enviar auto-reply (al cliente) usando las variables correctas del template
      try {
        const autoReplyParams = {
          name: templateParams.from_name,  // {{name}} en el template
          title: `Solicitud de cita - Plan ${templateParams.plan_name}`,  // {{title}} en el template
          from_email: templateParams.from_email,  // Email del cliente
          to_email: templateParams.from_email,    // 👈 Importante para que funcione el auto-reply
          from_phone: templateParams.from_phone,
          subject: templateParams.subject,
          submission_date: templateParams.submission_date,
          submission_time: templateParams.submission_time,
          plan_name: templateParams.plan_name,
          plan_description: templateParams.plan_description,
          plan_platforms: templateParams.plan_platforms,
          plan_advertising: templateParams.plan_advertising,
          plan_channelManagement: templateParams.plan_channelManagement,
          plan_mediaPlan: templateParams.plan_mediaPlan,
          plan_reports: templateParams.plan_reports,
          plan_price: templateParams.plan_price,
          preferred_date: templateParams.preferred_date,
          preferred_time: templateParams.preferred_time,
        };

        const autoReplyResult = await emailjs.send(
          "service_zgori0t",
          "template_3zqh9hn",
          autoReplyParams,
          "43w4Ev35LE7Su1Vnf"
        );
        console.log("✅ Auto-reply sent successfully:", autoReplyResult.text);
      } catch (autoReplyError) {
        console.warn("⚠️ Auto-reply failed, but main email was sent:", autoReplyError);
      }

      return { success: true, mainResult: mainEmailResult };
    } catch (error) {
      console.error("❌ Error sending main email:", error);
      return { success: false, error };
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);

      try {
        const now = new Date();
        const registered_date = now.toLocaleDateString("es-CO", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        });
        const registered_time = now.toLocaleTimeString("es-CO", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });

        const templateParams = {
          to_name: 'John Jiménez',
          from_name: formData.fullName,
          from_email: formData.email,
          from_phone: formData.phone,
          phone: formData.phone,
          subject: `Solicitud de cita - Plan ${selectedPlan?.name}`,
          submission_date: registered_date,
          submission_time: registered_time,
          plan_name: selectedPlan?.name,
          plan_description: selectedPlan?.description,
          plan_platforms: selectedPlan?.platforms,
          plan_advertising: selectedPlan?.advertising,
          plan_channelManagement: selectedPlan?.channelManagement,
          plan_mediaPlan: selectedPlan?.mediaPlan,
          plan_reports: selectedPlan?.reports,
          plan_price: selectedPlan?.price,
          preferred_date: formData.preferredDate,
          preferred_time: formData.preferredTime,
          message: `Nueva solicitud de cita para el plan ${selectedPlan?.name} (${selectedPlan?.price}). Cliente: ${formData.fullName}
Email: ${formData.email}
Teléfono: ${formData.phone}
Fecha preferida: ${formData.preferredDate}
Hora preferida: ${formData.preferredTime}`
        };

        const emailResult = await sendEmail(templateParams);

        if (emailResult.success) {
          setFormSubmitted(true);
        } else {
          throw new Error("Failed to send email");
        }
      } catch (error) {
        console.error("Error sending email:", error);
        alert(
          "Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo."
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof FormData]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <>
      {/* Custom Scrollbar Styles */}
<style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(19, 43, 60, 0.05);
          border-radius: 12px;
          margin: 8px 0;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, 
            rgba(19, 43, 60, 0.8) 0%, 
            rgba(19, 43, 60, 0.6) 50%,
            rgba(19, 43, 60, 0.8) 100%
          );
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 2px 4px rgba(19, 43, 60, 0.1);
          transition: all 0.2s ease;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, 
            rgba(19, 43, 60, 0.9) 0%, 
            rgba(19, 43, 60, 0.7) 50%,
            rgba(19, 43, 60, 0.9) 100%
          );
          box-shadow: 0 4px 8px rgba(19, 43, 60, 0.2);
          transform: scaleX(1.2);
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:active {
          background: linear-gradient(180deg, 
            rgba(19, 43, 60, 1) 0%, 
            rgba(19, 43, 60, 0.8) 50%,
            rgba(19, 43, 60, 1) 100%
          );
          box-shadow: 0 2px 4px rgba(19, 43, 60, 0.3);
        }
        
        /* For Firefox */
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: rgba(19, 43, 60, 0.6) rgba(19, 43, 60, 0.05);
        }
        
        /* Smooth scrolling */
        .custom-scrollbar {
          scroll-behavior: smooth;
        }
        
        /* Hide scrollbar on mobile for cleaner look */
        @media (max-width: 640px) {
          .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
          }
        }
      `}</style>

      <section
        ref={sectionRef}
        id="planes"
        className="py-24 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2
              ref={titleRef}
              className="text-3xl sm:text-4xl font-bold text-[rgb(19,43,60)] mb-8"
            >
              {t('pricing.title')}
            </h2>
            <p
              ref={subtitleRef}
              className="text-xl text-[rgb(19,43,60)]/70 max-w-3xl mx-auto"
            >
              {t('pricing.subtitle')}
            </p>
          </div>

          {/* Included Services */}
          <div className="bg-white rounded-3xl p-10 sm:p-16 mb-16 shadow-sm border border-gray-100">
            <h3
              ref={servicesTitleRef}
              className="text-2xl font-semibold text-[rgb(19,43,60)] text-center mb-12"
            >
              {t('pricing.included.title')}
            </h3>
            <div
              ref={servicesRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {includedServices.map((service, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 bg-gradient-to-r from-gray-50 to-white p-6 rounded-2xl border border-gray-100"
                >
                  <div className="w-10 h-10 bg-[rgb(19,43,60)]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <div className="text-[rgb(19,43,60)]">{service.icon}</div>
                  </div>
                  <span className="text-[rgb(19,43,60)] font-medium text-sm">
                    {service.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Plans */}
          <div
            ref={plansRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          >
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border ${plan.popular
                  ? "border-[rgb(19,43,60)] ring-2 ring-[rgb(19,43,60)]/20 transform scale-105"
                  : plan.isPersonal
                    ? "border-blue-300 ring-2 ring-blue-200"
                    : "border-gray-100"
                  }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-[rgb(19,43,60)] text-white px-4 py-1.5 rounded-lg text-xs font-medium">
                      Más Popular
                    </div>
                  </div>
                )}
                {plan.isPersonal && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium flex items-center space-x-1">
                      <User size={12} />
                      <span>Marca Personal</span>
                    </div>
                  </div>
                )}
                <div className="text-center">
                  <div className="flex items-center justify-center mb-3">
                    {plan.isPersonal && (
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                        <User size={16} className="text-blue-600" />
                      </div>
                    )}
                    <h3 className={`text-xl font-bold mb-0 ${plan.isPersonal ? "text-blue-700" : "text-[rgb(19,43,60)]"
                      }`}>
                      {plan.name}
                    </h3>
                  </div>
                  <div className={`text-3xl font-bold mb-4 ${plan.isPersonal ? "text-blue-700" : "text-[rgb(19,43,60)]"
                    }`}>
                    {plan.price}
                  </div>
                  <p className={`text-sm mb-8 leading-relaxed ${plan.isPersonal ? "text-blue-600/70" : "text-[rgb(19,43,60)]/70"
                    }`}>
                    {plan.description}
                  </p>
                  <button
                    onClick={() => openModal(plan.name)}
                    className={`w-full py-4 px-6 rounded-2xl font-medium transition-all duration-300 ${plan.popular
                      ? "bg-[rgb(19,43,60)] text-white hover:bg-[rgb(19,43,60)]/90 shadow-lg"
                      : plan.isPersonal
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg"
                        : "border-2 border-[rgb(19,43,60)] text-[rgb(19,43,60)] hover:bg-[rgb(19,43,60)] hover:text-white"
                      }`}
                  >
                    {plan.isPersonal ? "Impulsar mi Marca" : t('pricing.select')}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="text-center">
            <p ref={disclaimerRef} className="text-[rgb(19,43,60)]/70 text-sm">
              {t('pricing.disclaimer')}
            </p>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && selectedPlan && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
            onClick={closeModal}
          >
            <div
              ref={modalRef}
              className="bg-white rounded-3xl p-8 max-w-lg w-full relative max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgb(19,43,60) transparent'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 text-[rgb(19,43,60)] hover:text-[rgb(19,43,60)]/70 transition-colors"
              >
                <X size={24} />
              </button>

              {!showForm && !formSubmitted && (
                <>
                  <h3 className="text-2xl font-bold text-[rgb(19,43,60)] mb-4 pr-8">
                    {selectedPlan.name}
                  </h3>
                  <p className="text-[rgb(19,43,60)]/70 text-sm mb-6">
                    {selectedPlan.description}
                  </p>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                      <Check
                        size={16}
                        className="text-[rgb(19,43,60)] mr-3 mt-1 flex-shrink-0"
                      />
                      <span className="text-[rgb(19,43,60)] text-sm">
                        <strong>Plataformas:</strong> {selectedPlan.platforms}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check
                        size={16}
                        className="text-[rgb(19,43,60)] mr-3 mt-1 flex-shrink-0"
                      />
                      <span className="text-[rgb(19,43,60)] text-sm">
                        <strong>Pauta Publicitaria:</strong>{" "}
                        {selectedPlan.advertising}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check
                        size={16}
                        className="text-[rgb(19,43,60)] mr-3 mt-1 flex-shrink-0"
                      />
                      <span className="text-[rgb(19,43,60)] text-sm">
                        <strong>Administración de Canales:</strong>{" "}
                        {selectedPlan.channelManagement}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check
                        size={16}
                        className="text-[rgb(19,43,60)] mr-3 mt-1 flex-shrink-0"
                      />
                      <span className="text-[rgb(19,43,60)] text-sm">
                        <strong>Propuesta de Plan de Medios:</strong>{" "}
                        {selectedPlan.mediaPlan}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check
                        size={16}
                        className="text-[rgb(19,43,60)] mr-3 mt-1 flex-shrink-0"
                      />
                      <span className="text-[rgb(19,43,60)] text-sm">
                        <strong>Informes:</strong> {selectedPlan.reports}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <Check
                        size={16}
                        className="text-[rgb(19,43,60)] mr-3 mt-1 flex-shrink-0"
                      />
                      <span className="text-[rgb(19,43,60)] text-sm">
                        <strong>Fee Mensual:</strong> {selectedPlan.price}
                      </span>
                    </li>
                  </ul>
                  <button
                    onClick={handleConfirmSelection}
                    className="w-full py-4 px-6 rounded-2xl bg-[rgb(19,43,60)] text-white font-medium hover:bg-[rgb(19,43,60)]/90 transition-colors"
                  >
                    {t('pricing.confirm')}
                  </button>
                </>
              )}

              {showForm && !formSubmitted && (
                <>
                  <h3 className="text-2xl font-bold text-[rgb(19,43,60)] mb-4 pr-8">
                    {t('pricing.schedule')} {selectedPlan.name}
                  </h3>
                  <p className="text-[rgb(19,43,60)]/70 text-sm mb-6">
                    {t('pricing.form.title')}
                  </p>
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-[rgb(19,43,60)] mb-2">
                        {t('pricing.form.name')}
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[rgb(19,43,60)] focus:border-transparent transition-all"
                        placeholder="Ingrese su nombre"
                      />
                      {formErrors.fullName && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[rgb(19,43,60)] mb-2">
                        {t('pricing.form.email')}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[rgb(19,43,60)] focus:border-transparent transition-all"
                        placeholder={selectedPlan && isCorporatePlan(selectedPlan.name) ? "ejemplo@tuempresa.com" : "Ingrese su correo"}
                      />
                      {selectedPlan && isCorporatePlan(selectedPlan.name) && (
                        <p className="text-blue-600 text-xs mt-1 flex items-center">
                          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          Para planes empresariales se requiere correo corporativo (no Gmail, Hotmail, etc.)
                        </p>
                      )}
                      {formErrors.email && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[rgb(19,43,60)] mb-2">
                        {t('pricing.form.phone')}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[rgb(19,43,60)] focus:border-transparent transition-all"
                        placeholder="Ingrese su teléfono"
                      />
                      {formErrors.phone && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[rgb(19,43,60)] mb-2">
                        {t('pricing.form.date')}
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[rgb(19,43,60)] focus:border-transparent transition-all"
                        min={new Date().toISOString().split("T")[0]}
                      />
                      {formErrors.preferredDate && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.preferredDate}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[rgb(19,43,60)] mb-2">
                        {t('pricing.form.time')}
                      </label>
                      <input
                        type="time"
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[rgb(19,43,60)] focus:border-transparent transition-all"
                      />
                      {formErrors.preferredTime && (
                        <p className="text-red-500 text-xs mt-1">
                          {formErrors.preferredTime}
                        </p>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 rounded-2xl bg-[rgb(19,43,60)] text-white font-medium hover:bg-[rgb(19,43,60)]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>{t('pricing.form.sending')}</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>{t('pricing.form.submit')}</span>
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}

              {formSubmitted && (
                <>
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-[rgb(19,43,60)] mb-4">
                      {t('pricing.success.title')}
                    </h3>
                    <p className="text-[rgb(19,43,60)]/70 text-sm mb-8 leading-relaxed">
                      {t('pricing.success.message')}
                    </p>
                    <button
                      onClick={closeModal}
                      className="w-full py-4 px-6 rounded-2xl bg-[rgb(19,43,60)] text-white font-medium hover:bg-[rgb(19,43,60)]/90 transition-colors"
                    >
                      {t('clients.close')}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Pricing;
