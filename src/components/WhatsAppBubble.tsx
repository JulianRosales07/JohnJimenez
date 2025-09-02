import React from 'react';
import whatsappLogo from '../assets/images/social.png'; 

const WhatsAppBubble: React.FC = () => {

    const handleWhatsAppClick = () => {
        // Número de WhatsApp - reemplaza con el número real
        const phoneNumber = "573107368317"; // Formato internacional sin + ni espacios
        const message = encodeURIComponent("¡Hola! Me interesa conocer más sobre tus servicios de marketing digital.");
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

        window.open(whatsappUrl, '_blank');
    };

    return (
        <div
            onClick={handleWhatsAppClick}
            className="fixed bottom-6 right-6 z-50 cursor-pointer group"
        >
            {/* Burbuja principal */}
            <div className="relative">
                {/* Efecto de ondas */}
                <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20"></div>
                <div className="absolute inset-0 bg-green-500 rounded-full animate-pulse opacity-30"></div>

                {/* Burbuja principal */}
                
                    <img 
                        src={whatsappLogo} 
                        alt="WhatsApp" 
                        className="w-19 h-14 drop-shadow-sm"
                    />


                {/* Tooltip */}
                <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap">
                        ¡Escríbeme por WhatsApp!
                        <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-gray-900"></div>
                    </div>
                </div>

                {/* Badge de notificación */}
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
            </div>
        </div>
    );
};

export default WhatsAppBubble;