import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Button from '@/components/AppButton.tsx';
import { Phone, Mail, MessageCircle, Calendar, ArrowUpRight, ArrowRight } from 'lucide-react';
import AppTaxiDe from '@/components/AppTaxiDe';
import { CONTACT_INFO } from '@/constants';

interface HeroProps {
  onOpenBooking?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {

  const actionClass = "group flex min-h-14 w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffae55] sm:px-5";
  const supportingAction = actionClass + " border border-[#444] bg-[#222] text-[#fafafa] hover:border-[#ad7540] hover:bg-[#2b2723]";

  return (
    <section id="home" className="relative overflow-visible">
      {/* Hero Section with Background */}
      <div className="relative w-full flex flex-col items-center">
        
        {/* Background Image */}
        <div className="absolute top-0 left-0 w-full h-full z-0 bg-gray-900">

          {/* ✅ LOCAL IMAGE FROM /public */}
          <img
            src="/hero-taxi.png"
            alt="AS Taxi Hero"
            className="w-full h-full object-cover"
          />

          {/* Dark Vignette Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
        </div>

        {/* Main Hero Content Area */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 w-full min-h-[75vh] md:min-h-[85vh] flex flex-col items-center justify-center pt-32 pb-20 px-6 text-center text-white"
        >
          <h2 className="text-secondary font-bold text-xs md:text-sm tracking-[0.3em] uppercase mb-6 md:mb-8">
            Ihr Taxi Service
          </h2>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-8 md:mb-10 font-sans uppercase">
            AS Taxi und <br className="hidden sm:block" />
            Mietwagen Service
          </h1>
          
          <div className="mb-10 md:mb-14">
            <span className="text-lg md:text-3xl font-light block">
              aus Bingen am Rhein –
            </span>
            <span className="text-lg md:text-3xl font-bold block text-secondary uppercase tracking-widest mt-2">
              Zentrale am Stadtbahnhof
            </span>
          </div>
          
          <p className="max-w-3xl mx-auto text-gray-200 text-sm md:text-base leading-relaxed mb-10 md:mb-14 hidden sm:block font-light">
            Herzlich willkommen auf unserer Internetpräsenz von AS Taxi und Mietwagen Service in Bingen am Rhein. 
            Ihr Alternative zum Taxi für eine angenehme Fahrt. Wir hoffen, unsere Seite gefällt Ihnen.
          </p>

          <div className="flex flex-row flex-wrap justify-center items-center gap-4 md:gap-6">
            <Link to="/#news" className="inline-block">
              <Button className="bg-secondary hover:bg-[#d17a1a] text-white font-bold uppercase tracking-wider border-none px-5 md:px-10 py-3 md:py-4 text-[10px] md:text-sm shadow-xl">
                Was gibts neues?
              </Button>
            </Link>

            <Link to="/#guestbook" className="inline-block">
              <Button 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-black font-bold uppercase tracking-wider px-5 md:px-10 py-3 md:py-4 text-[10px] md:text-sm shadow-xl"
              >
                Was sagen die Gäste?
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      <div id="fahrt-buchen" className="relative bg-[#f7f7f7] px-4 py-6 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-6xl rounded-2xl bg-[#151515] p-5 text-white sm:rounded-[1.4rem] sm:p-8 lg:p-10">
          <div className="mb-5">
            <p className="mb-2 text-xs font-bold tracking-[0.12em] text-[#ffae55]">AS TAXI &amp; MIETWAGEN</p>
            <h2 className="text-[1.65rem] font-extrabold leading-tight tracking-tight sm:text-4xl">Wie möchten Sie buchen?</h2>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
            <button type="button" onClick={onOpenBooking}
              className={actionClass + " bg-[#ed922d] text-[#15110d] hover:bg-[#ffac50]"}>
              <Calendar size={20} aria-hidden="true" className="shrink-0" />
              Online buchen
              <ArrowRight size={18} aria-hidden="true" className="ml-auto shrink-0" />
            </button>
            <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className={supportingAction}>
              <Phone size={20} aria-hidden="true" className="shrink-0 text-[#ffae55]" />
              Anrufen
              <ArrowUpRight size={17} aria-hidden="true" className="ml-auto shrink-0 text-[#c5bdb4]" />
            </a>
            <a href={`https://wa.me/${CONTACT_INFO.mobile.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className={supportingAction}>
              <MessageCircle size={20} aria-hidden="true" className="shrink-0 text-[#ffae55]" />
              WhatsApp
              <ArrowUpRight size={17} aria-hidden="true" className="ml-auto shrink-0 text-[#c5bdb4]" />
            </a>
            <a href={`mailto:${CONTACT_INFO.email}?subject=Anfrage%20über%20Website`} className={supportingAction}>
              <Mail size={20} aria-hidden="true" className="shrink-0 text-[#ffae55]" />
              E-Mail schreiben
              <ArrowUpRight size={17} aria-hidden="true" className="ml-auto shrink-0 text-[#c5bdb4]" />
            </a>
          </div>
          <AppTaxiDe />
        </div>
      </div>
    </section>
  );
};

export default Hero;
