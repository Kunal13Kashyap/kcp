import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { gsap, prefersReducedMotion } from '@/hooks/animations';
import { useAnchorNav } from '@/hooks/useAnchorNav';
import { company } from '@/data/company';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { anchors, active, setActive, scrollTo } = useAnchorNav();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = anchors
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setActive, anchors]);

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

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    scrollTo(event, id);
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-ink/95 py-3 shadow-lg shadow-ink/20 backdrop-blur-md' : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <a
            href="#home"
            onClick={(e) => handleClick(e, 'home')}
            className="group flex min-w-0 items-center gap-2 text-paper"
          >
            <img
              src="/assets/logo/logo.png"
              alt="Kashyap Cooling Point logo"
              className="h-8 w-auto shrink-0 object-contain sm:h-10"
            />
            <span className="font-display text-sm font-extrabold leading-none tracking-tight sm:hidden">KCP</span>
            <span className="hidden font-display text-lg font-extrabold leading-none tracking-tight sm:inline">KASHYAP</span>
            <span className="hidden font-display text-lg leading-none tracking-tight opacity-70 sm:inline">COOLING POINT</span>
            <span className="ml-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150 sm:ml-1" />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {anchors.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleClick(e, link.id)}
                className={`relative text-sm font-medium text-paper/80 transition-colors duration-300 hover:text-paper ${
                  active === link.id ? '!text-paper' : ''
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300 ${
                    active === link.id ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a href="#contact" onClick={(e) => handleClick(e, 'contact')} className="btn-primary !px-5 !py-2.5 !text-xs">
              Enquire Now
            </a>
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
        <div className="flex flex-1 flex-col justify-center gap-2 overflow-y-auto px-6 pb-10 pt-24 sm:px-8">
          {anchors.map((link, i) => (
            <div key={link.id} data-menu-item>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleClick(e, link.id)}
                className="group flex items-baseline gap-4 border-b border-paper/10 py-4"
              >
                <span className="text-xs font-semibold text-accent">0{i + 1}</span>
                <span className="font-display text-3xl font-bold tracking-tight text-paper transition-colors group-hover:text-accent sm:text-4xl">
                  {link.label}
                </span>
              </a>
            </div>
          ))}
          <div data-menu-item className="mt-8">
            <a href="#contact" onClick={(e) => handleClick(e, 'contact')} className="btn-primary w-full justify-center">
              Enquire Now
            </a>
          </div>
          <div data-menu-item className="mt-8 text-sm text-slate-grey">
            {company.phone} · {company.email}
          </div>
        </div>
      </div>
    </>
  );
}
