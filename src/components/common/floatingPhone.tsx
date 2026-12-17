import React from "react";
import { Phone } from "lucide-react";

const PHONE_NUMBER_DISPLAY = "+91 7316914533";
const PHONE_NUMBER_HREF = "tel:+917316914533";

const FloatingPhone = () => {
    return (
        <a
            href={PHONE_NUMBER_HREF}
            aria-label={`Call ${PHONE_NUMBER_DISPLAY}`}
            title={`Call ${PHONE_NUMBER_DISPLAY}`}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-1 ring-black/10 transition-all duration-200 hover:scale-105 hover:brightness-110 active:scale-95"
        >
            <Phone className="h-6 w-6 shrink-0" aria-hidden="true" />
        </a>
    );
};

export default FloatingPhone;
