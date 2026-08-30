
"use client";
import { useState } from "react";

const SITE_CONFIG = {
  academyName: "AL FARIHA QURAN ACADEMY",
  shortName: "AL FARIHA",
  whatsappNumber: "923152121312",
  whatsappDisplay: "+92 315 2121312",
  email: "alfarihaquranacademy@gmail.com",
  facebookHandle: "alfarihaquran",
  facebookId: "61592598561483",
  facebookPage: "https://www.facebook.com/profile.php?id=61592598561483",
  instagramHandle: "alfarihaquran",
  instagramPage: "https://www.instagram.com/alfarihaquran/",
  logoImage: "/logo.png",
};

const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
};
const defaultWaMsg = "Assalamu Alaikum, I would like to book a free trial class at AL Fariha Quran Academy.";

/* Crystal Clear SVG Icons */
const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M.057 24 1.743 17.837a9.56 9.56 0 0 1-1.486-5.09C.26 5.92 5.556.624 12.382.624c3.18 0 6.167 1.24 8.413 3.488 2.245 2.248 3.48 5.236 3.48 8.414 0 6.828-5.295 12.123-12.123 12.123-1.99 0-3.903-.52-5.586-1.456L.057 24Zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981Zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.1 3.205 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414Z"/></svg>
);
const FacebookIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8Z"/></svg>
);
const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z"/></svg>
);
const MailIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 8.2 6.2a2 2 0 0 0 2.4 0L22 6"/></svg>
);
const StarIcon = ({ className = "w-3 h-3" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M12 2.5 14.3 8.1h6L15.4 11.7l1.8 5.6L12 13.9 6.8 17.3l1.8-5.6L3.7 8.1h6L12 2.5Z"/></svg>
);

const COURSES = [
  { title: "Noorani Qaida", desc: "Foundation for Quran reading with correct pronunciation.", icon: "ا" },
  { title: "Nazra Quran", desc: "Fluent Quran recitation with proper articulation.", icon: "ٱ" },
  { title: "Tajweed", desc: "Master the rules of Tajweed to beautify your recitation.", icon: "۝" },
  { title: "Hifz", desc: "Memorization program with structured revision plans.", icon: "ح" },
  { title: "Translation", desc: "Understand meaning with authentic translation.", icon: "ت" },
  { title: "Islamic Studies", desc: "Aqeedah, Fiqh, Seerah, and Adab for daily life.", icon: "ع" },
  { title: "Namaz", desc: "Complete guidance for performing Salah correctly.", icon: "ص" },
  { title: "Duas and Kalimas", desc: "Daily Duas, 6 Kalimas, and essential Adhkar.", icon: "د" },
  { title: "Quran for Kids", desc: "Engaging and playful method for young learners.", icon: "ﷲ" },
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  return (
    <div className="min-h-screen bg-[#fefcf8] text-slate-900">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap'); body{font-family:'Plus Jakarta Sans',sans-serif}`}</style>
      
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8 h-[72px] flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-[12px] bg-emerald-900 p-[6px] flex items-center justify-center shadow"><img src={SITE_CONFIG.logoImage} alt="logo" className="h-full w-full object-contain rounded-[6px]" /></div>
            <div className="leading-[1.05]"><div className="font-extrabold text-[16px] tracking-tight text-slate-900">AL FARIHA</div><div className="text-[10px] tracking-[0.24em] text-amber-600 font-bold">QURAN ACADEMY</div></div>
            <div className="hidden sm:flex flex-col border-l border-amber-200/60 pl-3 ml-1"><span className="text-[15px] font-bold text-amber-600 leading-none" style={{fontFamily:"Amiri, serif"}}>اقرأ</span><span className="text-[8px] font-bold tracking-widest text-emerald-800">IQRA</span></div>
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium"><a href="#home" className="text-emerald-800">Home</a><a href="#courses" className="hover:text-emerald-800">Courses</a><a href="#about" className="hover:text-emerald-800">About</a><a href="#teachers" className="hover:text-emerald-800">Teachers</a><a href="#contact" className="hover:text-emerald-800">Contact</a></nav>
          <div className="flex items-center gap-3">
            <a href={getWhatsAppLink(defaultWaMsg)} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex h-11 px-6 rounded-full bg-[#0f3d2e] text-white text-[13px] font-bold items-center gap-2 hover:bg-black transition"><WhatsAppIcon className="w-4 h-4" />Book Free Trial</a>
            <button onClick={()=>setMenu(!menu)} className="lg:hidden h-10 w-10 rounded-full border grid place-items-center">{menu?"✕":"☰"}</button>
          </div>
        </div>
        {menu && <div className="lg:hidden border-t bg-white px-5 py-4 flex flex-col gap-3 text-[14px]"><a href="#home" onClick={()=>setMenu(false)}>Home</a><a href="#courses" onClick={()=>setMenu(false)}>Courses</a><a href="#contact" onClick={()=>setMenu(false)}>Contact</a><a href={getWhatsAppLink(defaultWaMsg)} target="_blank" rel="noopener noreferrer" className="h-11 rounded-full bg-emerald-900 text-white grid place-items-center font-bold">Book Free Trial</a></div>}
      </header>

      {/* Hero */}
      <section id="home" className="mx-auto max-w-[1280px] px-5 lg:px-8 py-10 lg:py-16 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/60 bg-amber-50 px-3 py-1 text-[11px] font-bold tracking-wide text-amber-800"><span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>ONLINE QURAN EDUCATION</div>
          <h1 className="mt-5 text-[44px] lg:text-[60px] font-extrabold leading-[0.95] tracking-[-0.03em]">Learn Quran<br/>Online<br/><span className="text-emerald-700">with Qualified<br/>Teachers</span></h1>
          <p className="mt-5 max-w-[480px] text-[15px] leading-6 text-slate-600">Learn the Holy Quran from the comfort of your home with qualified <span className="font-semibold text-slate-900">male & female teachers</span>. One-to-one classes for kids, brothers and sisters of all ages.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={getWhatsAppLink("Book a Free Trial - Al Fariha")} target="_blank" rel="noopener noreferrer" className="inline-flex h-[48px] px-7 rounded-full bg-[#0f3d2e] text-white text-[14px] font-bold items-center gap-2 hover:bg-black transition shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)]"><WhatsAppIcon className="w-4 h-4" />Book a Free Trial</a>
            <a href="#courses" className="inline-flex h-[48px] px-7 rounded-full border border-black/10 bg-white text-[14px] font-bold items-center gap-2 hover:bg-slate-50">Explore Courses →</a>
          </div>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-[520px]">
            <div className="rounded-[14px] border bg-white p-3 shadow-sm"><div className="text-[12px]">✦</div><div className="mt-1 text-[11px] font-bold leading-tight">Qualified Teachers</div></div>
            <div className="rounded-[14px] border bg-white p-3 shadow-sm"><div className="text-[12px]">👥</div><div className="mt-1 text-[11px] font-bold leading-tight">Male & Female Teachers</div></div>
            <div className="rounded-[14px] border bg-white p-3 shadow-sm"><div className="text-[12px]">◎</div><div className="mt-1 text-[11px] font-bold leading-tight">One-to-One Classes</div></div>
            <div className="rounded-[14px] border bg-white p-3 shadow-sm"><div className="text-[12px]">◷</div><div className="mt-1 text-[11px] font-bold leading-tight">Flexible Timings</div></div>
          </div>
        </div>

        {/* IQRA Card - More Attractive, No Quran Image */}
        <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
          <div className="relative rounded-[28px] bg-gradient-to-br from-[#0a3326] via-[#0f4d39] to-[#144d38] p-[10px] shadow-[0_30px_80px_-20px_rgba(4,30,20,0.6)]">
            <div className="relative rounded-[20px] bg-gradient-to-br from-[#0c3a2b] to-[#0e4a38] p-8 lg:p-10 overflow-hidden">
              <div className="absolute inset-0 opacity-[0.07]" style={{backgroundImage:"radial-gradient(white 1px, transparent 1px)", backgroundSize:"22px 22px"}}></div>
              <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"></div>
              <div className="relative">
                <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-amber-300/20 bg-black/20 px-4 py-1.5 backdrop-blur"><span className="text-[10px] tracking-[0.2em] text-amber-200/80">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span></div>
                <div className="mt-10 text-center"><h2 className="text-[88px] lg:text-[122px] font-bold leading-none text-white select-none" style={{fontFamily:"Amiri, serif", textShadow:"0 0 40px rgba(251,191,36,0.45), 0 4px 30px rgba(0,0,0,0.6), 0 0 0 rgba(255,255,255,0.8)"}}>اِقْرَأْ</h2><div className="mx-auto mt-2 h-px w-28 bg-gradient-to-r from-transparent via-amber-300/40 to-transparent"></div></div>
                <div className="mt-8 text-center"><div className="text-[11px] tracking-[0.42em] text-amber-200 font-bold">AL FARIHA QURAN</div><div className="mt-1.5 text-[10px] tracking-[0.22em] text-emerald-100/60 font-medium">ONLINE ACADEMY • SINCE 2020</div></div>
                <div className="mt-10 flex justify-center"><div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-[11px] text-emerald-100 backdrop-blur"><span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]"></span>Live Classes • 24/7 Support</div></div>
              </div>
              <div className="pointer-events-none absolute left-5 top-5 h-16 w-16 rounded-tl-[20px] border-l border-t border-amber-200/20"></div>
              <div className="pointer-events-none absolute right-5 bottom-5 h-16 w-16 rounded-br-[20px] border-r border-b border-amber-200/20"></div>
            </div>
          </div>
          <div className="absolute -top-4 -right-2 lg:-right-4 rounded-[16px] bg-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.25)] border border-black/5 px-4 py-3 flex items-center gap-3"><div className="h-10 w-10 rounded-full bg-amber-100 grid place-items-center font-extrabold text-amber-700 text-[13px]">1000+</div><div><div className="text-[11px] font-extrabold tracking-wide">Students Taught</div><div className="flex items-center gap-1 text-[10px] text-amber-500"><span className="flex"><StarIcon/><StarIcon/><StarIcon/><StarIcon/><StarIcon/></span>4.9/5</div></div></div>
          <div className="absolute -bottom-4 -left-2 lg:-left-4 rounded-[16px] bg-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.25)] border border-black/5 px-4 py-3 flex items-center gap-3"><div className="h-10 w-10 rounded-full bg-emerald-50 grid place-items-center text-[18px]">👩‍🏫</div><div><div className="text-[11px] font-extrabold">Male & Female Teachers</div><div className="text-[10px] text-slate-500">Comfortable for everyone</div></div></div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="bg-white border-t border-black/5 py-16">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto"><div className="text-[11px] font-bold tracking-[0.2em] text-amber-600">OUR COURSES</div><h2 className="mt-2 text-[32px] font-extrabold tracking-tight">Quran & Islamic Courses</h2></div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COURSES.map(c=>(
              <div key={c.title} className="rounded-[20px] border border-black/5 bg-[#fcfcf9] p-6 hover:shadow-lg hover:-translate-y-1 transition">
                <div className="h-11 w-11 rounded-[12px] bg-emerald-900 text-amber-200 grid place-items-center font-bold" style={{fontFamily:"Amiri, serif"}}>{c.icon}</div>
                <div className="mt-4 font-bold">{c.title}</div><div className="mt-1 text-[13px] text-slate-600 leading-5">{c.desc}</div>
                <a href={getWhatsAppLink(`I want to know about ${c.title}`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-[13px] font-bold text-emerald-800 hover:text-amber-600">Enquire on WhatsApp →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact with clear SVG logos */}
      <section id="contact" className="py-16 bg-[#f8f6f1] border-t">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid md:grid-cols-4 gap-5">
            <div className="rounded-[20px] border bg-white p-6"><div className="h-10 w-10 rounded-full bg-[#25D366] text-white grid place-items-center"><WhatsAppIcon className="w-5 h-5"/></div><div className="mt-4 text-[12px] font-bold">WHATSAPP</div><div className="mt-1 font-bold">{SITE_CONFIG.whatsappDisplay}</div><a href={getWhatsAppLink("Hello")} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-9 px-4 rounded-full border text-[12px] font-bold items-center gap-2">Message Us →</a></div>
            <div className="rounded-[20px] border bg-white p-6"><div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center"><MailIcon className="w-5 h-5"/></div><div className="mt-4 text-[12px] font-bold">EMAIL</div><div className="mt-1 font-bold text-[13px] break-all">{SITE_CONFIG.email}</div><a href={`mailto:${SITE_CONFIG.email}`} className="mt-4 inline-flex h-9 px-4 rounded-full border text-[12px] font-bold items-center gap-2">Send Email →</a></div>
            <div className="rounded-[20px] border bg-white p-6"><div className="h-10 w-10 rounded-full bg-[#1877F2] text-white grid place-items-center"><FacebookIcon className="w-5 h-5"/></div><div className="mt-4 text-[12px] font-bold">FACEBOOK PAGE</div><div className="mt-1 font-bold text-[14px]">@{SITE_CONFIG.facebookHandle}</div><a href={SITE_CONFIG.facebookPage} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-9 px-4 rounded-full border text-[12px] font-bold items-center gap-2"><FacebookIcon className="w-4 h-4 text-[#1877F2]" />Visit Facebook →</a></div>
            <div className="rounded-[20px] border bg-white p-6"><div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white grid place-items-center"><InstagramIcon className="w-5 h-5"/></div><div className="mt-4 text-[12px] font-bold">INSTAGRAM</div><div className="mt-1 font-bold text-[14px]">@{SITE_CONFIG.instagramHandle}</div><a href={SITE_CONFIG.instagramPage} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-9 px-4 rounded-full border text-[12px] font-bold items-center gap-2"><InstagramIcon className="w-4 h-4" />Follow Us →</a></div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-300 border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8 py-10 flex flex-wrap justify-between gap-6 text-[13px]">
          <div>{SITE_CONFIG.academyName} • IQRA - اقرأ باسم ربك</div>
          <div className="flex gap-4"><a href={SITE_CONFIG.facebookPage} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white"><FacebookIcon className="w-4 h-4"/>Facebook</a><a href={SITE_CONFIG.instagramPage} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white"><InstagramIcon className="w-4 h-4"/>Instagram</a></div>
        </div>
      </footer>

      <a href={getWhatsAppLink(defaultWaMsg)} target="_blank" rel="noopener noreferrer" className="fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full bg-[#25D366] shadow-[0_12px_30px_-10px_rgba(37,211,102,0.8)] grid place-items-center text-white hover:scale-105 transition"><WhatsAppIcon className="w-7 h-7"/></a>
    </div>
  );
}
