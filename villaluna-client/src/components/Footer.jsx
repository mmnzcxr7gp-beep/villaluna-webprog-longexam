import { Link } from 'react-router-dom';
import { Globe, MessageCircle, Mail } from 'lucide-react';
import logo from '../assets/img/nubdexchange_logo.png';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
];

const socialLinks = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: MessageCircle, href: '#', label: 'Messages' },
  { icon: Mail, href: '#', label: 'Email' },
];

const Footer = () => {
  return (
    <footer className="border-t-2 border-nu-blue bg-nu-blue px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="BulldogEx"
              className="h-9 w-9 rounded-full border-2 border-white/30 bg-white object-contain"
            />
            <span className="text-xl font-bold text-white">BulldogEx Shop</span>
          </Link>
          <p className="text-sm text-white/70">
            Campus essentials, simple ordering.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-3 sm:items-center lg:items-start">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-gold">
            Navigate
          </p>
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm font-medium text-white/80 transition hover:text-nu-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div className="flex flex-col gap-3 sm:items-start lg:items-end">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-nu-gold">
            Follow Us
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="text-white/70 transition hover:text-nu-gold"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/20 pt-6 sm:flex-row">
        <p className="text-xs text-white/60">
          © {new Date().getFullYear()} BulldogEx Shop. All rights reserved.
        </p>
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/50">
          Products | Cart | Pickup
        </p>
      </div>
    </footer>
  );
};

export default Footer;

