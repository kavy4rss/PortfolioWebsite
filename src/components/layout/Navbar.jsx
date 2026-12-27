import { useState, useEffect, useRef, useCallback } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const serviceSubLinks = [
  {
    label: 'Web Development (Kanpur)',
    to: '/web-developer-kanpur',
    description: 'Fast React/Next.js sites, e-commerce & SEO',
  },
  {
    label: 'App Development (Kanpur & UP)',
    to: '/app-developer-kanpur',
    description: 'Android & iOS apps (React Native / Expo)',
  },
  {
    label: 'Custom Software & SaaS (Kanpur & UP)',
    to: '/saas-software-kanpur',
    description: 'ERPs, CRMs & multi-tenant B2B SaaS MVPs',
  },
  {
    label: 'AI & Graphic Design (Kanpur & UP)',
    to: '/graphic-designer-kanpur',
    description: 'Logos, AI visuals, print & social packs',
  },
];

const projectSubLinks = [
  {
    label: 'Projects',
    to: '/projects',
    description: 'Production SaaS, AI & web apps',
  },
  {
    label: 'Client Concepts',
    to: '/client-concepts',
    description: 'Live concepts built for real businesses',
  },
];

const navItems = [
  { type: 'link', label: 'Home', to: '/' },
  { type: 'link', label: 'About', to: '/about' },
  { type: 'dropdown', id: 'services', label: 'Services', children: serviceSubLinks },
  { type: 'dropdown', id: 'projects', label: 'Projects', children: projectSubLinks },
  { type: 'link', label: 'Blog', to: '/blog' },
  { type: 'link', label: 'Clients', to: '/clients' },
  { type: 'link', label: 'Contact', to: '/contact' },
];

function isProjectsSectionActive(pathname) {
  return (
    pathname === '/projects' ||
    pathname.startsWith('/projects/') ||
    pathname === '/client-concepts'
  );
}

function isServicesSectionActive(pathname) {
  return (
    pathname === '/web-developer-kanpur' ||
    pathname === '/app-developer-kanpur' ||
    pathname === '/saas-software-kanpur' ||
    pathname === '/graphic-designer-kanpur' ||
    pathname.startsWith('/services/') ||
    pathname.startsWith('/work/')
  );
}

function isDropdownSubActive(subTo, pathname) {
  if (subTo === '/projects') {
    return pathname === '/projects' || pathname.startsWith('/projects/');
  }
  if (subTo === '/web-developer-kanpur') {
    return (
      pathname === '/web-developer-kanpur' ||
      pathname === '/services/ecommerce-website-kanpur' ||
      pathname === '/services/website-development-kanpur' ||
      pathname.startsWith('/work/')
    );
  }
  if (subTo === '/app-developer-kanpur') {
    return (
      pathname === '/app-developer-kanpur' ||
      pathname === '/services/android-ios-app-kanpur' ||
      pathname === '/services/app-developer-uttar-pradesh' ||
      pathname === '/services/school-coaching-app-kanpur' ||
      pathname === '/services/app-development-kanpur'
    );
  }
  if (subTo === '/saas-software-kanpur') {
    return (
      pathname === '/saas-software-kanpur' ||
      pathname === '/services/custom-software-kanpur' ||
      pathname === '/services/b2b-saas-development-uttar-pradesh' ||
      pathname === '/services/crm-erp-development-kanpur' ||
      pathname === '/services/saas-development'
    );
  }
  return pathname === subTo;
}

function KALogo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex items-center gap-2 group min-h-[44px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C10] rounded-lg"
      aria-label="Kavya Agrawal Home"
    >
      <span
        className="font-display font-bold text-xl tracking-tight"
        style={{
          background: 'linear-gradient(135deg, #F5C518, #FFFFFF)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Kavya Agrawal
      </span>
    </Link>
  );
}

function NavDesktopDropdown({ id, label, items, isActive, reducedMotion }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const closeTimerRef = useRef(null);
  const pointerDownRef = useRef(false);
  const location = useLocation();

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closeMenu = useCallback((returnFocus = false) => {
    clearCloseTimer();
    setOpen(false);
    if (returnFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        closeMenu(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, closeMenu]);

  useEffect(() => () => clearCloseTimer(), []);

  const focusMenuItem = (index) => {
    requestAnimationFrame(() => {
      itemRefs.current[index]?.focus();
    });
  };

  const handleMouseEnter = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setOpen(false), 150);
  };

  const handleTriggerPointerDown = () => {
    pointerDownRef.current = true;
  };

  const handleTriggerFocus = () => {
    if (pointerDownRef.current) {
      pointerDownRef.current = false;
      return;
    }
    setOpen(true);
  };

  const handleTriggerClick = () => {
    pointerDownRef.current = false;
    clearCloseTimer();
    setOpen((prev) => !prev);
  };

  const handleTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      focusMenuItem(0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      focusMenuItem(items.length - 1);
    }
  };

  const handleMenuKeyDown = (e) => {
    const count = items.length;
    const currentIndex = itemRefs.current.findIndex((el) => el === document.activeElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusMenuItem((currentIndex + 1) % count);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusMenuItem((currentIndex - 1 + count) % count);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusMenuItem(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      focusMenuItem(count - 1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu(true);
    }
  };

  const handleContainerBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      closeMenu(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onBlur={handleContainerBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${id}-desktop-menu`}
        onPointerDown={handleTriggerPointerDown}
        onFocus={handleTriggerFocus}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        className={`relative inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 py-1.5 px-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C10] ${
          isActive || open ? 'text-white' : 'text-[#A0A0AA] hover:text-white'
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? 'rotate-180 text-[#F5C518]' : ''}`}
        />
        {isActive && (
          <motion.span
            layoutId="nav-underline"
            className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
            style={{ background: 'linear-gradient(90deg, #F5C518, #FFFFFF)' }}
          />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={`${id}-desktop-menu`}
            role="menu"
            aria-label={`${label} submenu`}
            onKeyDown={handleMenuKeyDown}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: 'easeOut' }}
            className="absolute left-1/2 -translate-x-1/2 top-full mt-2.5 w-72 p-2 rounded-2xl shadow-2xl z-50"
            style={{
              background: 'rgba(15, 16, 23, 0.96)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 24px rgba(245, 197, 24, 0.08)',
            }}
          >
            {items.map((sub, idx) => (
              <NavLink
                key={sub.to}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                role="menuitem"
                to={sub.to}
                end={sub.to === '/client-concepts'}
                onClick={() => closeMenu(false)}
                className={({ isActive: subActive }) => {
                  const active = isDropdownSubActive(sub.to, location.pathname) || subActive;
                  return `flex flex-col gap-0.5 px-3.5 py-2.5 rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] ${
                    active
                      ? 'bg-[#F5C518]/[0.12] text-white border border-[#F5C518]/30'
                      : 'text-[#E5E5EA] hover:bg-white/[0.06] hover:text-white border border-transparent'
                  }`;
                }}
              >
                {({ isActive: subActive }) => {
                  const active = isDropdownSubActive(sub.to, location.pathname) || subActive;
                  return (
                    <>
                      <span className="flex items-center justify-between text-sm font-semibold">
                        <span className={active ? 'text-[#F5C518]' : 'text-white'}>{sub.label}</span>
                        {active && (
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: '#F5C518' }}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="text-xs text-[#A0A0AA]">{sub.description}</span>
                    </>
                  );
                }}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DesktopNav({ reducedMotion }) {
  const location = useLocation();
  const projectsActive = isProjectsSectionActive(location.pathname);
  const servicesActive = isServicesSectionActive(location.pathname);

  return (
    <nav className="hidden md:flex items-center gap-4 lg:gap-6" aria-label="Main navigation">
      {navItems.map((item) => {
        if (item.type === 'dropdown') {
          const active = item.id === 'services' ? servicesActive : projectsActive;
          return (
            <NavDesktopDropdown
              key={item.id}
              id={item.id}
              label={item.label}
              items={item.children}
              isActive={active}
              reducedMotion={reducedMotion}
            />
          );
        }

        return (
          <div key={item.to} className="relative">
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => {
                const servicesActive =
                  item.to === '/web-developer-kanpur' &&
                  (isActive ||
                    location.pathname.startsWith('/services/') ||
                    location.pathname.startsWith('/work/'));
                const blogActive =
                  item.to === '/blog' &&
                  (isActive || location.pathname.startsWith('/blog/'));
                const finalActive = servicesActive || blogActive || isActive;
                return `relative text-sm font-medium whitespace-nowrap transition-colors duration-200 py-1.5 px-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C10] ${
                  finalActive ? 'text-white' : 'text-[#A0A0AA] hover:text-white'
                }`;
              }}
            >
              {({ isActive }) => {
                const servicesActive =
                  item.to === '/web-developer-kanpur' &&
                  (isActive ||
                    location.pathname.startsWith('/services/') ||
                    location.pathname.startsWith('/work/'));
                const blogActive =
                  item.to === '/blog' &&
                  (isActive || location.pathname.startsWith('/blog/'));
                const finalActive = servicesActive || blogActive || isActive;
                return (
                <>
                  {item.label}
                  {finalActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                      style={{ background: 'linear-gradient(90deg, #F5C518, #FFFFFF)' }}
                    />
                  )}
                </>
                );
              }}
            </NavLink>
          </div>
        );
      })}

      <Link
        to="/contact"
        className="relative ml-2 px-5 py-2.5 rounded-pill text-sm font-semibold text-black overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C10]"
        style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
      >
        <span className="relative z-10">Let&apos;s Talk</span>
        <span
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(135deg, #E6B800, #F5C518)' }}
        />
      </Link>
    </nav>
  );
}

function MobileDrawer({ open, onClose, reducedMotion }) {
  const location = useLocation();
  const projectsActive = isProjectsSectionActive(location.pathname);
  const servicesActive = isServicesSectionActive(location.pathname);
  const [expanded, setExpanded] = useState({
    projects: projectsActive,
    services: servicesActive,
  });

  useEffect(() => {
    if (open) {
      setExpanded({
        projects: projectsActive,
        services: servicesActive,
      });
    }
  }, [open, projectsActive, servicesActive]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const drawerVariants = reducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0 } },
        exit: { opacity: 0, transition: { duration: 0 } },
      }
    : {
        hidden: { x: '100%', opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 280, damping: 30 } },
        exit: { x: '100%', opacity: 0, transition: { duration: 0.25 } },
      };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed right-0 top-0 bottom-0 z-50 w-72 max-w-[85vw] md:hidden flex flex-col"
            style={{
              background: 'rgba(13,14,20,0.98)',
              borderLeft: '1px solid rgba(255,255,255,0.08)',
              paddingBottom: 'env(safe-area-inset-bottom)',
            }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
              <KALogo onClick={onClose} />
              <button
                type="button"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                aria-label="Close menu"
              >
                <X size={20} className="text-[#E5E5EA]" />
              </button>
            </div>

            <nav className="flex flex-col gap-2 p-4 flex-1 overflow-y-auto" aria-label="Mobile navigation">
              {navItems.map((item) => {
                if (item.type === 'dropdown') {
                  const sectionActive =
                    item.id === 'services' ? servicesActive : projectsActive;
                  const isOpen = Boolean(expanded[item.id]);
                  return (
                    <div key={item.id} className="flex flex-col gap-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`mobile-${item.id}-accordion`}
                        onClick={() =>
                          setExpanded((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        className={`w-full min-h-[44px] flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] ${
                          sectionActive
                            ? 'text-[#F5C518] bg-[#F5C518]/10 border border-[#F5C518]/25'
                            : 'text-[#D4D4DC] hover:text-white hover:bg-white/5 border border-transparent'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#F5C518]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`mobile-${item.id}-accordion`}
                            initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
                            className="overflow-hidden pl-3 ml-3 border-l border-white/10 flex flex-col gap-2 py-1"
                          >
                            {item.children.map((sub) => {
                              const subActive = isDropdownSubActive(sub.to, location.pathname);

                              return (
                                <Link
                                  key={sub.to}
                                  to={sub.to}
                                  onClick={onClose}
                                  className={`min-h-[44px] flex flex-col justify-center px-3.5 py-2.5 rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] ${
                                    subActive
                                      ? 'bg-[#F5C518]/15 text-[#F5C518] border border-[#F5C518]/30'
                                      : 'text-[#D4D4DC] hover:text-white hover:bg-white/5 border border-transparent'
                                  }`}
                                >
                                  <span className="text-sm font-semibold">{sub.label}</span>
                                  <span className="text-xs text-[#A0A0AA]">{sub.description}</span>
                                </Link>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) => {
                      const servicesActive =
                        item.to === '/web-developer-kanpur' &&
                        (isActive ||
                          location.pathname.startsWith('/services/') ||
                          location.pathname.startsWith('/work/'));
                      const blogActive =
                        item.to === '/blog' &&
                        (isActive || location.pathname.startsWith('/blog/'));
                      const finalActive = servicesActive || blogActive || isActive;
                      return `min-h-[44px] flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] ${
                        finalActive
                          ? 'text-[#F5C518] bg-[#F5C518]/[0.12] border border-[#F5C518]/30'
                          : 'text-[#D4D4DC] hover:text-white hover:bg-white/5 border border-transparent'
                      }`;
                    }}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            <div className="p-4 border-t border-white/5">
              <Link
                to="/contact"
                onClick={onClose}
                className="flex items-center justify-center w-full min-h-[44px] px-5 py-3 rounded-pill text-sm font-semibold text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
                style={{ background: 'linear-gradient(135deg, #F5C518, #FFE57F)' }}
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          scrolled ? 'glass-nav py-2.5' : 'py-4 bg-transparent'
        }`}
        style={{ paddingTop: scrolled ? 'max(0.625rem, env(safe-area-inset-top))' : 'max(1rem, env(safe-area-inset-top))' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <KALogo />
          <DesktopNav reducedMotion={reducedMotion} />

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518]"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu size={22} className="text-[#E5E5EA]" />
          </button>
        </div>
      </motion.header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} reducedMotion={reducedMotion} />
    </>
  );
}
