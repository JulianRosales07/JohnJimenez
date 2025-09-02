import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const translations = {
  es: {
    // Header
    'nav.home': 'Inicio',
    'nav.about': 'Sobre Mí',
    'nav.services': 'Servicios',
    'nav.results': 'Resultados',
    'nav.plans': 'Planes',
    'nav.contact': 'Contacto',
    'nav.language': 'Español',
    
    // Hero
    'hero.year': '2025',
    'hero.name': 'JHON JIMÉNEZ',
    'hero.title': 'PMM',
    'hero.subtitle': 'Marketing Estratégico Digital',
    'hero.projects': '+50 Proyectos',
    'hero.countries': '7 Países',
    'hero.roi': 'ROI +500%',
    'hero.welcome': '"Gracias por escribir... y estar interesado en mi trabajo como experto en marketing digital, especializado en E-commerce y Estrategia Digital."',
    'hero.signature': 'Jhon Jiménez',
    'hero.cta1': 'Conoce mis servicios',
    'hero.cta2': 'Contáctame',
    
    // Introduction
    'intro.title': 'Transformación Digital Estratégica',
    'intro.text': '"Ahora, eres parte de quienes le apuestan a la transformación digital, como una herramienta de crecimiento, buscando ser referentes en resultados (ventas), dando a conocer tu empresa a través de nuevas experiencias para cada uno de tus clientes o usuarios, garantizando calidad y resultados."',
    'intro.growth': 'Crecimiento',
    'intro.growth.desc': 'Estrategias enfocadas en resultados medibles',
    'intro.experiences': 'Experiencias',
    'intro.experiences.desc': 'Nuevas formas de conectar con tus clientes',
    'intro.results': 'Resultados',
    'intro.results.desc': 'Garantía de calidad en cada proyecto',
    
    // About Me
    'about.title': 'Sobre Mí',
    'about.name': 'John Jiménez - Product Marketing Manager',
    'about.description': 'Soy Mercadólogo con más de 6 años de experiencia en marketing y publicidad digital e innovación, he desarrollado productos y servicios a nivel nacional e internacional en sectores como: moda en textiles y accesorios, medicina estética y de belleza, inmobiliario, gastronómico y hospitalidad. Además he participado en la formulación y ejecución de proyectos de fortalecimiento empresarial desde la transformación digital, análisis de datos, paid media y comunicaciones, aportando así, a procesos de crecimiento, sostenibilidad y expansión en el mediano plazo.',
    'about.video.title': 'Conoce Mi Historia',
    'about.video.desc': 'Mi Trayectoria en Marketing Digital',
    'about.video.subtitle': 'Descubre cómo he ayudado a más de 50 empresas a transformar su presencia digital',
    'about.skills.title': 'Áreas de Especialización',
    'about.experience.title': 'Mis Valores Profesionales',
    'about.philosophy.title': 'Mi Filosofía de Trabajo',
    'about.philosophy.text': '"Creo firmemente que el marketing digital exitoso no se trata solo de números y métricas, sino de crear conexiones auténticas entre las marcas y las personas. Cada proyecto es una oportunidad de contar una historia que resuene, genere valor y construya relaciones duraderas."',
    'about.philosophy.signature': 'John Jiménez, PMM',
    
    // Services
    'services.title': 'Servicios Especializados',
    'services.strategic.title': 'Marketing Estratégico',
    'services.strategic.desc': 'Estrategias digitales personalizadas para impulsar tu marca',
    'services.ecommerce.title': 'E-commerce',
    'services.ecommerce.desc': 'Soluciones completas para potenciar tu tienda online',
    'services.consulting.title': 'Consultorías',
    'services.consulting.desc': 'Asesoramiento experto para optimizar tus procesos digitales',
    'services.benefits.title': 'Beneficios Destacados',
    'services.benefit1.title': 'Posiciona y genera experiencias digitales',
    'services.benefit1.desc': 'Construye una presencia digital sólida y memorable que conecte con tu audiencia objetivo',
    'services.benefit2.title': 'Incrementa tus leads y ventas',
    'services.benefit2.desc': 'Estrategias enfocadas en conversión y ROI que transforman visitantes en clientes',
    'services.benefit3.title': 'Convierte más, mejora tus ventas y disminuye tus costos',
    'services.benefit3.desc': 'Optimización inteligente de recursos y procesos para maximizar resultados',
    
    // How Can I Help
    'help.title': '¿Cómo te puedo ayudar?',
    'help.subtitle': 'Mi enfoque está en crear soluciones digitales que generen resultados tangibles para tu negocio',
    'help.plan.title': 'Plan estratégico y comercial',
    'help.plan.desc': 'Desarrollo de estrategias integrales alineadas con tus objetivos de negocio',
    'help.segmentation.title': 'Segmentación de públicos alineados',
    'help.segmentation.desc': 'Identificación y análisis profundo de tus audiencias objetivo',
    'help.infrastructure.title': 'Infraestructura digital adaptada a tus necesidades',
    'help.infrastructure.desc': 'Construcción de ecosistemas digitales personalizados y escalables',
    'help.acquisition.title': 'Modelo de adquisición de clientes constante',
    'help.acquisition.desc': 'Sistemas automatizados para la captación continua de leads cualificados',
    'help.cta': 'Conversemos sobre tu proyecto',
    
    // Clients
    'clients.title': 'Presencia Internacional',
    'clients.subtitle': 'Colaborando con empresas líderes en 7 países',
    'clients.featured': 'Clientes destacados',
    'clients.close': 'Cerrar',
    
    // Results
    'results.title': 'Resultados que Hablan por Sí Solos',
    'results.subtitle': 'Casos de éxito reales con métricas comprobadas y ROI excepcional',
    'results.sectors.title': 'Sectores de Especialización',
    'results.investment': 'Inversión',
    'results.sales': 'Ventas',
    'results.reach': 'Alcance',
    'results.conversions': 'Conversiones',
    
    // Pricing
    'pricing.title': 'Planes de Trabajo',
    'pricing.subtitle': 'Todos los planes incluyen servicios esenciales para garantizar el éxito de tu proyecto',
    'pricing.included.title': 'Servicios Incluidos en Todos los Planes',
    'pricing.select': 'Seleccionar Plan',
    'pricing.confirm': 'Confirmar Selección',
    'pricing.schedule': 'Agendar Cita para',
    'pricing.form.title': 'Complete el formulario para programar una cita con nuestro equipo.',
    'pricing.form.name': 'Nombre Completo',
    'pricing.form.email': 'Correo Electrónico',
    'pricing.form.phone': 'Teléfono',
    'pricing.form.date': 'Fecha Preferida',
    'pricing.form.time': 'Hora Preferida',
    'pricing.form.submit': 'Agendar Cita',
    'pricing.form.sending': 'Enviando...',
    'pricing.success.title': '¡Cita Agendada!',
    'pricing.success.message': 'Gracias por seleccionar el plan. Hemos recibido tu solicitud y nos pondremos en contacto contigo pronto para confirmar tu cita.',
    'pricing.disclaimer': '* Los precios no incluyen IVA ni valor de pauta publicitaria',
    
    // Contact
    'contact.title': 'Conversemos sobre tu Proyecto',
    'contact.subtitle': 'Estoy disponible para ayudarte a transformar tu negocio. Contacta conmigo a través de cualquiera de estos canales.',
    'contact.phone.title': 'Contacto Telefónico',
    'contact.digital.title': 'Contacto Digital',
    'contact.email.title': '¿Prefieres escribir?',
    'contact.email.desc': 'Envíame un mensaje y te responderé en menos de 24 horas',
    'contact.email.cta': 'Enviar Email',
    
    // Footer
    'footer.tagline': 'Marketing Estratégico Digital',
    'footer.made': 'Hecho con',
    'footer.for': 'para impulsar tu negocio',
    'footer.back': 'Volver arriba',
    'footer.rights': 'Todos los derechos reservados.',
  },
  en: {
    // Header
    'nav.home': 'Home',
    'nav.about': 'About Me',
    'nav.services': 'Services',
    'nav.results': 'Results',
    'nav.plans': 'Plans',
    'nav.contact': 'Contact',
    'nav.language': 'English',
    
    // Hero
    'hero.year': '2025',
    'hero.name': 'JHON JIMÉNEZ',
    'hero.title': 'PMM',
    'hero.subtitle': 'Strategic Digital Marketing',
    'hero.projects': '+50 Projects',
    'hero.countries': '7 Countries',
    'hero.roi': 'ROI +500%',
    'hero.welcome': '"Thank you for reaching out... and for being interested in my work as a digital marketing expert, specialized in E-commerce and Digital Strategy."',
    'hero.signature': 'Jhon Jiménez',
    'hero.cta1': 'Discover my services',
    'hero.cta2': 'Contact me',
    
    // Introduction
    'intro.title': 'Strategic Digital Transformation',
    'intro.text': '"Now, you are part of those who bet on digital transformation, as a growth tool, seeking to be leaders in results (sales), making your company known through new experiences for each of your clients or users, guaranteeing quality and results."',
    'intro.growth': 'Growth',
    'intro.growth.desc': 'Strategies focused on measurable results',
    'intro.experiences': 'Experiences',
    'intro.experiences.desc': 'New ways to connect with your customers',
    'intro.results': 'Results',
    'intro.results.desc': 'Quality guarantee in every project',
    
    // About Me
    'about.title': 'About Me',
    'about.name': 'John Jiménez - Product Marketing Manager',
    'about.description': 'I am a Marketer with more than 6 years of experience in digital marketing, advertising and innovation. I have developed products and services nationally and internationally in sectors such as: fashion in textiles and accessories, aesthetic and beauty medicine, real estate, gastronomy and hospitality. I have also participated in the formulation and execution of business strengthening projects from digital transformation, data analysis, paid media and communications, thus contributing to growth, sustainability and expansion processes in the medium term.',
    'about.video.title': 'Know My Story',
    'about.video.desc': 'My Journey in Digital Marketing',
    'about.video.subtitle': 'Discover how I have helped more than 50 companies transform their digital presence',
    'about.skills.title': 'Areas of Specialization',
    'about.experience.title': 'My Professional Values',
    'about.philosophy.title': 'My Work Philosophy',
    'about.philosophy.text': '"I firmly believe that successful digital marketing is not just about numbers and metrics, but about creating authentic connections between brands and people. Each project is an opportunity to tell a story that resonates, generates value and builds lasting relationships."',
    'about.philosophy.signature': 'John Jiménez, PMM',
    
    // Services
    'services.title': 'Specialized Services',
    'services.strategic.title': 'Strategic Marketing',
    'services.strategic.desc': 'Personalized digital strategies to boost your brand',
    'services.ecommerce.title': 'E-commerce',
    'services.ecommerce.desc': 'Complete solutions to enhance your online store',
    'services.consulting.title': 'Consulting',
    'services.consulting.desc': 'Expert advice to optimize your digital processes',
    'services.benefits.title': 'Outstanding Benefits',
    'services.benefit1.title': 'Position and generate digital experiences',
    'services.benefit1.desc': 'Build a solid and memorable digital presence that connects with your target audience',
    'services.benefit2.title': 'Increase your leads and sales',
    'services.benefit2.desc': 'Conversion and ROI focused strategies that transform visitors into customers',
    'services.benefit3.title': 'Convert more, improve your sales and reduce your costs',
    'services.benefit3.desc': 'Intelligent optimization of resources and processes to maximize results',
    
    // How Can I Help
    'help.title': 'How can I help you?',
    'help.subtitle': 'My focus is on creating digital solutions that generate tangible results for your business',
    'help.plan.title': 'Strategic and commercial plan',
    'help.plan.desc': 'Development of comprehensive strategies aligned with your business objectives',
    'help.segmentation.title': 'Aligned audience segmentation',
    'help.segmentation.desc': 'Identification and deep analysis of your target audiences',
    'help.infrastructure.title': 'Digital infrastructure adapted to your needs',
    'help.infrastructure.desc': 'Construction of personalized and scalable digital ecosystems',
    'help.acquisition.title': 'Constant customer acquisition model',
    'help.acquisition.desc': 'Automated systems for continuous capture of qualified leads',
    'help.cta': 'Let\'s talk about your project',
    
    // Clients
    'clients.title': 'International Presence',
    'clients.subtitle': 'Collaborating with leading companies in 7 countries',
    'clients.featured': 'Featured clients',
    'clients.close': 'Close',
    
    // Results
    'results.title': 'Results that Speak for Themselves',
    'results.subtitle': 'Real success cases with proven metrics and exceptional ROI',
    'results.sectors.title': 'Specialization Sectors',
    'results.investment': 'Investment',
    'results.sales': 'Sales',
    'results.reach': 'Reach',
    'results.conversions': 'Conversions',
    
    // Pricing
    'pricing.title': 'Work Plans',
    'pricing.subtitle': 'All plans include essential services to guarantee the success of your project',
    'pricing.included.title': 'Services Included in All Plans',
    'pricing.select': 'Select Plan',
    'pricing.confirm': 'Confirm Selection',
    'pricing.schedule': 'Schedule Appointment for',
    'pricing.form.title': 'Complete the form to schedule an appointment with our team.',
    'pricing.form.name': 'Full Name',
    'pricing.form.email': 'Email',
    'pricing.form.phone': 'Phone',
    'pricing.form.date': 'Preferred Date',
    'pricing.form.time': 'Preferred Time',
    'pricing.form.submit': 'Schedule Appointment',
    'pricing.form.sending': 'Sending...',
    'pricing.success.title': 'Appointment Scheduled!',
    'pricing.success.message': 'Thank you for selecting the plan. We have received your request and will contact you soon to confirm your appointment.',
    'pricing.disclaimer': '* Prices do not include VAT or advertising budget value',
    
    // Contact
    'contact.title': 'Let\'s Talk About Your Project',
    'contact.subtitle': 'I am available to help you transform your business. Contact me through any of these channels.',
    'contact.phone.title': 'Phone Contact',
    'contact.digital.title': 'Digital Contact',
    'contact.email.title': 'Prefer to write?',
    'contact.email.desc': 'Send me a message and I will respond in less than 24 hours',
    'contact.email.cta': 'Send Email',
    
    // Footer
    'footer.tagline': 'Strategic Digital Marketing',
    'footer.made': 'Made with',
    'footer.for': 'to boost your business',
    'footer.back': 'Back to top',
    'footer.rights': 'All rights reserved.',
  }
};

export const TranslationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['es']] || key;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};