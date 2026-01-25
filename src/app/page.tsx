'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Phone, MapPin, Utensils, Facebook, Mail, 
  Music, Menu, X, Soup, ChevronRight, Clock, Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CasaArdeleanaHome() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-ro-cream selection:bg-ro-terra selection:text-white font-sans text-ro-wood antialiased">

      {/* --- PROMO BAR --- */}
      <div className="promo-bar">
        <div className="promo-desktop">
          <span>Concept demo • Conținut orientativ • Dezvoltat de sky.ro • <a href="mailto:dan.trifan@sky.ro">dan.trifan@sky.ro</a> • <a href="tel:+40720088880">+4 0720 088 880</a></span>
          <a className="btn-promo" href="https://wa.me/40720088880" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <div className="promo-mobile">
          <div className="promo-left">Concept demo</div>
          <div className="promo-center">Dezvoltat de sky.ro</div>
          <div className="promo-right"><a href="tel:+40720088880">+4 0720 088 880</a></div>
        </div>
      </div>

      {/* --- NAVBAR --- */}
      <nav className="sticky left-0 right-0 z-[60] bg-ro-cream/95 backdrop-blur-md shadow-md h-16 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
           <div className="flex flex-col leading-tight border-l-4 border-ro-terra pl-3">
              <span className="font-serif font-bold text-xl tracking-tight text-ro-wood transition-colors">CASA ARDELEANĂ</span>
              <span className="text-[10px] font-bold text-ro-mustard uppercase tracking-widest">Tradiție Ardelenească din 1991</span>
           </div>

           <div className="hidden md:flex items-center gap-8 font-bold uppercase tracking-widest text-xs">
              <a href="#despre" className="hover:text-ro-terra transition">Despre</a>
              <a href="#meniu" className="hover:text-ro-terra transition">Meniul Zilei</a>
              <a href="#galerie" className="hover:text-ro-terra transition">Galerie</a>
              <a href="#contact" className="hover:text-ro-terra transition">Contact</a>
           </div>

           <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 md:hidden text-ro-wood transition-colors"
           >
              {isMobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
           </button>
        </div>
      </nav>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="fixed inset-0 bg-ro-cream z-[70] flex flex-col p-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif font-bold text-ro-terra">CASA ARDELEANĂ</span>
              <button onClick={closeMenu} className="text-ro-wood"><X size={35} /></button>
            </div>
            <div className="flex flex-col space-y-8">
              {['despre', 'meniu', 'galerie', 'contact'].map((item) => (
                <a key={item} href={`#${item}`} onClick={closeMenu} className="text-4xl font-serif font-bold text-ro-wood capitalize flex items-center justify-between">
                  {item} <ChevronRight className="text-ro-mustard" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <header className="relative h-[90dvh] md:h-[85dvh] flex items-center justify-center overflow-hidden">
         <Image
            src="/hero-ardelean.jpg"
            alt="Interior rustic"
            fill className="object-cover"
            priority
            unoptimized
         />
         <div className="absolute inset-0 bg-gradient-to-t from-ro-wood/90 via-ro-wood/40 to-transparent md:bg-black/40" />
         
         <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <div>
               <span className="inline-block bg-ro-mustard text-ro-wood px-4 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest mb-6">
                 Tradiție Ardelenească din 1991
               </span>
               <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6 drop-shadow-lg">
                  Mâncare de casă, <br/><span className="italic text-ro-mustard font-light">atmosferă caldă.</span>
               </h1>
               <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl mx-auto font-light leading-relaxed">
                  Te așteptăm cu sarmale aburinde și ciorbe ca la mama acasă, pe Bulevardul 1 Decembrie.
               </p>
               <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="#contact" className="bg-ro-terra text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-ro-mustard transition-colors shadow-2xl active:scale-95">
                    Rezervă o masă
                  </a>
                  <div className="hidden sm:flex border-2 border-white text-white px-10 py-5 rounded-xl font-bold text-lg items-center gap-2">
                    <Phone size={20} /> 0722 294 733
                  </div>
               </div>
            </div>
         </div>
      </header>

      {/* --- ABOUT SECTION --- */}
      <section id="despre" className="py-20 px-6 bg-ro-cream">
         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
               <div className="relative z-10 aspect-square rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                  <Image src="/about-1.jpg" alt="Local" fill className="object-cover" unoptimized />
               </div>
               <div className="absolute -bottom-6 -right-6 z-20 w-1/2 aspect-square rounded-2xl overflow-hidden shadow-2xl border-8 border-white hidden md:block">
                  <Image src="/about-2.jpg" alt="Mancare" fill className="object-cover" unoptimized />
               </div>
               <div className="absolute -top-10 -left-10 w-32 h-32 bg-ro-mustard/20 rounded-full blur-3xl" />
            </div>

            <div className="space-y-6">
               <h2 className="font-serif text-4xl md:text-5xl font-bold text-ro-wood leading-tight">
                  Povestea <span className="text-ro-terra">Casei Ardelene</span>
               </h2>
               <p className="text-lg text-gray-600 leading-relaxed">
                  Suntem un restaurant de familie unde punem accent pe grija personală. Nu suntem doar un loc unde mănânci, ci un loc unde te simți ca acasă.
               </p>
               <div className="space-y-4 pt-4">
                  {[
                    { icon: <Utensils />, t: "Mâncare tradițională", d: "Gătită zilnic după rețete autentice." },
                    { icon: <Music />, t: "Evenimente & voie bună", d: "Mese de familie sau seri de karaoke." },
                    { icon: <MapPin />, t: "Locație accesibilă", d: "Bulevardul 1 Decembrie 1918 nr. 5A." }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white transition-colors">
                       <div className="bg-ro-terra/10 p-3 rounded-lg text-ro-terra">{item.icon}</div>
                       <div>
                          <h4 className="font-bold text-ro-wood">{item.t}</h4>
                          <p className="text-sm text-gray-500">{item.d}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* --- MENU SECTION --- */}
      <section id="meniu" className="py-24 px-6 bg-ro-stone/30 relative overflow-hidden">
         <div className="absolute inset-0 opacity-5 pointer-events-none bg-pattern-wood" />
         
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-ro-wood mb-4 uppercase tracking-tight">Gustul de Acasă</h2>
            <p className="text-gray-600 mb-12 text-lg">Meniul zilei, pregătit proaspăt în fiecare dimineață.</p>

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-ro-wood/5">
                <div className="bg-ro-terra py-10 px-6 text-white text-center relative">
                   <Soup size={40} className="mx-auto mb-4 opacity-80" />
                   <h3 className="font-serif text-3xl font-bold mb-2 uppercase">Meniul Zilei</h3>
                   <div className="inline-block bg-ro-mustard text-ro-wood px-6 py-1 rounded-full text-sm font-bold">Luni - Vineri • 11:00 - 17:00</div>
                </div>

                <div className="p-8 md:p-12 space-y-8">
                   <div className="flex justify-between items-start text-left gap-4">
                      <div>
                         <h4 className="font-bold text-xl text-ro-wood">Ciorbă (la alegere)</h4>
                         <p className="text-sm text-gray-500 italic">Perișoare, văcuță sau burtă</p>
                      </div>
                      <span className="font-serif font-bold text-2xl text-ro-terra whitespace-nowrap">15 LEI</span>
                   </div>
                   <div className="border-t border-dashed border-gray-200 w-full" />
                   <div className="flex justify-between items-start text-left gap-4">
                      <div>
                         <h4 className="font-bold text-xl text-ro-wood">Fel principal</h4>
                         <p className="text-sm text-gray-500 italic">Tochitură ardelenească sau șnițel cu piure</p>
                      </div>
                      <span className="font-serif font-bold text-2xl text-ro-terra whitespace-nowrap">28 LEI</span>
                   </div>
                   <div className="border-t border-dashed border-gray-200 w-full" />
                   <div className="flex justify-between items-start text-left gap-4">
                      <div>
                         <h4 className="font-bold text-xl text-ro-wood">Desertul casei</h4>
                         <p className="text-sm text-gray-500 italic">Papanași cu smântână sau clătite</p>
                      </div>
                      <span className="font-serif font-bold text-2xl text-ro-terra whitespace-nowrap">12 LEI</span>
                   </div>
                </div>

                <div className="bg-ro-cream p-6 border-t border-ro-stone">
                    <div className="flex items-center justify-center gap-2 text-ro-terra font-bold">
                       <Facebook size={20} /> Vezi meniul complet pe Facebook
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section id="galerie" className="py-24 px-6 bg-ro-cream">
         <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
               <h2 className="font-serif text-4xl md:text-5xl font-bold text-ro-wood">Galerie foto</h2>
               <p className="text-gray-500 mt-2">Momente surprinse la Casa Ardeleană</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 h-[600px] md:h-[500px]">
               <div className="relative col-span-2 row-span-2 rounded-2xl overflow-hidden group">
                  <Image src="/gallery-1.jpg" alt="Interior" fill className="object-cover group-hover:scale-110 transition duration-700" unoptimized />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition" />
               </div>
               <div className="relative rounded-2xl overflow-hidden group">
                  <Image src="/gallery-2.jpg" alt="Mancare" fill className="object-cover group-hover:scale-110 transition duration-700" unoptimized />
               </div>
               <div className="relative rounded-2xl overflow-hidden group">
                  <Image src="/gallery-3.jpg" alt="Eveniment" fill className="object-cover group-hover:scale-110 transition duration-700" unoptimized />
               </div>
               <div className="relative col-span-2 rounded-2xl overflow-hidden group">
                  <Image src="/gallery-4.jpg" alt="Atmosfera" fill className="object-cover group-hover:scale-110 transition duration-700" unoptimized />
               </div>
            </div>
         </div>
      </section>

      {/* --- CONTACT & RESERVATIONS SECTION --- */}
      <section id="contact" className="py-20 px-6 bg-ro-cream">
         <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
               <h2 className="font-serif text-4xl md:text-5xl font-bold text-ro-wood mb-4">Contact & Rezervări</h2>
               <p className="text-lg text-gray-600">Te așteptăm cu masa pusă și voie bună.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               <div className="space-y-8">
                  <div className="flex items-center gap-4">
                     <div className="bg-ro-terra/10 p-3 rounded-lg text-ro-terra"><Phone size={24}/></div>
                     <div>
                        <div className="text-sm font-bold uppercase tracking-widest text-gray-500">Telefon</div>
                        <span className="text-xl font-serif">0722 294 733</span>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="bg-ro-terra/10 p-3 rounded-lg text-ro-terra"><MapPin size={24}/></div>
                     <div>
                        <div className="text-sm font-bold uppercase tracking-widest text-gray-500">Adresă</div>
                        <p className="text-lg">Bulevardul 1 Decembrie 1918 nr. 5A, București</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="bg-ro-terra/10 p-3 rounded-lg text-ro-terra mt-1"><Clock size={24}/></div>
                     <div>
                        <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Program</div>
                        <div className="text-sm space-y-1">
                           <p>Duminică: 12:00 - 00:00</p>
                           <p>Luni: 02:00 - 12:00</p>
                           <p>Marți: 12:00 - 00:00</p>
                           <p>Miercuri: 12:00 - 00:00</p>
                           <p>Joi: 12:00 - 00:00</p>
                           <p>Vineri: 12:00 - 00:00</p>
                           <p>Sâmbătă: 12:00 - 00:00</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="bg-white p-8 rounded-2xl shadow-xl border border-ro-wood/5">
                  <h3 className="font-serif text-2xl font-bold mb-6 text-ro-wood">Trimite o solicitare</h3>
                  <form className="space-y-4">
                     <input type="text" placeholder="Nume" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-lg focus:border-ro-terra outline-none transition" />
                     <input type="tel" placeholder="Telefon" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-lg focus:border-ro-terra outline-none transition" />
                     <div className="grid grid-cols-2 gap-4">
                        <input type="date" placeholder="mm/dd/yyyy" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-lg focus:border-ro-terra outline-none transition" />
                        <input type="number" placeholder="Persoane" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-lg focus:border-ro-terra outline-none transition" />
                     </div>
                     <textarea rows={4} placeholder="Detalii (Ex: Rezervare masă, zi de naștere, etc.)" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-lg focus:border-ro-terra outline-none transition"></textarea>
                     <button className="w-full bg-ro-terra text-white font-bold py-4 rounded-lg hover:bg-ro-mustard transition shadow-lg active:scale-95 text-lg">
                        Trimite Rezervarea
                     </button>
                  </form>
               </div>
            </div>
         </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-ro-wood text-white py-16 px-6">
         <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
               <div className="text-center md:text-left">
                  <div className="font-serif font-bold text-2xl mb-4">CASA ARDELEANĂ</div>
                  <p className="text-gray-300">Tradiție Ardelenească din 1991</p>
               </div>

               <div className="text-center md:text-left">
                  <h4 className="font-bold text-lg mb-4">Detalii de contact</h4>
                  <p className="text-gray-300 mb-2">Bulevardul 1 Decembrie 1918 nr. 5A, București</p>
                  <p className="text-gray-300">0722 294 733</p>
               </div>

               <div className="text-center md:text-left">
                  <h4 className="font-bold text-lg mb-4">Program</h4>
                  <div className="text-sm space-y-1 text-gray-300">
                     <p>Duminică: 12:00 - 00:00</p>
                     <p>Luni: 02:00 - 12:00</p>
                     <p>Marți: 12:00 - 00:00</p>
                     <p>Miercuri: 12:00 - 00:00</p>
                     <p>Joi: 12:00 - 00:00</p>
                     <p>Vineri: 12:00 - 00:00</p>
                     <p>Sâmbătă: 12:00 - 00:00</p>
                  </div>
               </div>

               <div className="text-center">
                  <iframe
                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1197.9405005259077!2d26.174409061774487!3d44.429085508498154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1fead7c140001%3A0xca37bbe10f816204!2sBulevardul%201%20Decembrie%201918%205a%2C%20032451%20Bucure%C8%99ti!5e0!3m2!1sen!2sro!4v1769363343601!5m2!1sen!2sro"
                     width="250"
                     height="180"
                     style={{ border: 0 }}
                     allowFullScreen
                     loading="lazy"
                     referrerPolicy="no-referrer-when-downgrade"
                     className="rounded-lg"
                  ></iframe>
               </div>
            </div>

            <div className="text-center mt-12 pt-8 border-t border-white/10">
               <p className="text-gray-400 text-sm mb-4">© {new Date().getFullYear()} Restaurant Casa Ardeleană. Toate drepturile rezervate.</p>
               <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-400 text-sm">Crafted in the clouds by</span>
                  <a href="https://sky.ro" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                     <img src="/skyro.png" alt="skyro.png" className="h-8" />
                  </a>
               </div>
            </div>
         </div>
      </footer>

      {/* --- WHATSAPP FLOATING BUTTON (SVG Version - No Font Needed) --- */}
      <a
        href="https://wa.me/40720088880"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300"
      >
        {/* Official WhatsApp SVG Icon */}
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

    </div>
  );
}