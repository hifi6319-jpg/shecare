import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppFAB: React.FC = () => {
    return (
        <div className="fixed bottom-8 right-8 z-[90] flex flex-col items-end space-y-4 pb-[env(safe-area-inset-bottom,0px)]">
            {/* Label Tooltip */}
            <div className="bg-white px-4 py-2 rounded-xl shadow-2xl border border-primary/10 text-dark font-bold text-sm animate-bounce">
                Chat with us!
            </div>

            <a
                href="https://wa.me/919442190903"
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 active:scale-95 group relative"
            >
                {/* Pulse effect */}
                <span className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20"></span>
                <MessageCircle size={32} />
            </a>
        </div>
    );
};

export default WhatsAppFAB;
