import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/img/nubdexchange_logo.png';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
];

const authLinks = [
  { label: 'Sign In', to: '/signin' },
  { label: 'Sign Up', to: '/signup' },
];

const baseLinkStyles =
  'rounded-full border-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-nu-gold focus:ring-offset-2';

const navLinkClassName = ({ isActive }) =>
  [
    baseLinkStyles,
    isActive
      ? 'border-nu-blue bg-nu-blue text-white'
      : 'border-transparent text-nu-text-secondary hover:border-nu-blue hover:bg-nu-blue-light hover:text-nu-blue',
  ].join(' ');

const authLinkClassName = ({ isActive }) =>
  [
    baseLinkStyles,
    isActive
      ? 'border-nu-blue bg-nu-blue text-white'
      : 'border-nu-blue text-nu-blue hover:bg-nu-blue hover:text-white',
  ].join(' ');

const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-nu-border bg-nu-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-nu-gold focus:ring-offset-2 rounded-full"
          aria-label="BulldogEx Shop Home"
        >
          <img
            src={logo}
            alt="BulldogEx"
            className="h-9 w-9 rounded-full border-2 border-nu-blue bg-nu-bg object-contain"
          />
          <div className="space-y-0.5">
            <p className="text-xl font-bold text-nu-text">BulldogEx Shop</p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={navLinkClassName}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mx-2 h-6 w-px bg-nu-border" aria-hidden="true" />
          {authLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={authLinkClassName}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-nu-text hover:bg-nu-bg focus:outline-none focus:ring-2 focus:ring-nu-gold focus:ring-offset-2 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          <span className="sr-only">Open main menu</span>
          {isMobileMenuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t-2 border-nu-border bg-nu-surface transition-all duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-2 px-4 py-4" aria-label="Mobile navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={navLinkClassName}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="my-2 h-px w-full bg-nu-border" aria-hidden="true" />
          {authLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={authLinkClassName}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default NavBar;

