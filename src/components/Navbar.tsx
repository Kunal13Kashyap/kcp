import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '@/hooks/animations';
import { company } from '@/data/company';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/clients', label: 'Clients' },
  { to: '/contact', label: 'Contact' },
];

function Wordmark({ dark }: { dark?: boolean }) {
  return (
    <Link to="/" className={`group flex items-baseline gap-2 ${dark ? 'text-ink' : 'text-paper'}`}>
      <span className="font-display text-lg font-extrabold leading-none tracking-tight">
        KASHYAP
      </span>
      <span className="font-display text-lg leading-none tracking-tight opacity-70">COOLING POINT</span>
      <span className="ml-1 h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open || !menuRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-menu-item]',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: 0.1 }
      );
    }, menuRef);
    return () => ctx.revert();
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-ink/95 py-3 shadow-lg shadow-ink/20 backdrop-blur-md' : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <Wordmark />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                {...link}
                isActive={
                  link.to === '/' ? window.location.pathname === '/' : window.location.pathname.startsWith(link.to)
                }
              />
            ))}
          </nav>
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="btn-primary !px-5 !py-2.5 !text-xs"
            >
              Enquire Now
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 text-paper lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span
              className={`h-px w-7 bg-current transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-7 bg-current transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </header>

      <div
        ref={menuRef}
        className={`fixed inset-0 z-40 flex flex-col bg-ink transition-all duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex flex-1 flex-col justify-center gap-2 px-8 pt-20">
          {navLinks.map((link, i) => (
            <div key={link.to} data-menu-item>
              <Link
                to={link.to}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-4 border-b border-paper/10 py-4"
              >
                <span className="text-xs font-semibold text-accent">0{i + 1}</span>
                <span className="font-display text-4xl font-bold tracking-tight text-paper transition-colors group-hover:text-accent">
                  {link.label}
                </span>
              </Link>
            </div>
          ))}
          <div data-menu-item className="mt-8">
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
              Discuss Your Project
            </Link>
          </div>
          <div data-menu-item className="mt-8 text-sm text-slate-grey">
            {company.phone} · {company.email}
          </div>
        </div>
      </div>
    </>
  );
}

function NavLink({ to, label, isActive }: { to: string; label: string; isActive: boolean }) {
  return (
    <Link
      to={to}
      className={`relative text-sm font-medium text-paper/80 transition-colors duration-300 hover:text-paper ${
        isActive ? '!text-paper' : ''
      }`}
    >
      {label}
      <span
        className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300 ${
          isActive ? 'w-full' : 'w-0'
        }`}
      />
    </Link>
  );
}
