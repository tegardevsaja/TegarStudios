import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#selected-work' },
  { label: 'Proof', href: '#proof' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'selected-work', 'proof', 'faq', 'contact'];
      const current = [...sections].reverse().find((id) => {
        const element = document.getElementById(id);
        if (!element) return false;
        return window.scrollY >= element.offsetTop - 140;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl px-1">
      <div
        className={`flex items-center justify-between gap-6 rounded-[1.5rem] border px-4 py-3 transition-all duration-300 md:px-6 ${
          scrolled
            ? 'border-slate-200/80 bg-white/70 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur-md'
            : 'border-white/40 bg-white/30 backdrop-blur-sm'
        }`}
      >
        <a href="#hero" className="whitespace-nowrap text-sm font-semibold uppercase tracking-[0.28em] text-slate-900 md:text-base">
          Tegar Studio
        </a>

        <ul className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] transition-all duration-300 ${
                  activeSection === item.href.replace('#', '')
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:bg-white/80 hover:text-slate-950'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 whitespace-nowrap"
        >
          Inquiry
          <ArrowUpRight size={16} />
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-slate-900 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="mt-2 rounded-[1.5rem] border border-slate-200/70 bg-white/90 px-6 py-5 shadow-[0_18px_44px_rgba(15,23,42,0.10)] backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-xl px-3 py-2 text-sm uppercase tracking-[0.2em] text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white"
                onClick={() => setIsOpen(false)}
              >
                Inquiry
                <ArrowUpRight size={16} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
