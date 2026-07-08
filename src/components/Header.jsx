import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navItems = [{
    path: '/',
    label: 'Accueil'
  }, {
    path: '/services',
    label: 'Nos Services'
  }, {
    path: '/about',
    label: 'À Propos'
  }, {
    path: '/portfolio',
    label: 'Réalisations'
  }, {
    path: '/blog',
    label: 'Blog'
  }, {
    path: '/contact',
    label: 'Contact'
  }];
  return <motion.header initial={{
    y: -100
  }} animate={{
    y: 0
  }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-effect shadow-lg' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover-lift">
            <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/028cab25-0f7b-4dd4-b69c-e34d1218cb84/b4e54a7d9278a0bae2aafbeea831a3f6.png" alt="Events by Chabrole Logo" className="h-12 w-auto" />
            <div className="hidden sm:block">
              <h1 className="font-serif text-xl font-semibold text-gradient">
                Events by Chabrole
              </h1>
              <p className="text-xs text-gray-600 italic">Event Management</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map(item => <Link key={item.path} to={item.path} className={`relative font-medium transition-colors duration-300 hover:text-rose-400 ${location.pathname === item.path || item.path === '/blog' && location.pathname.startsWith('/blog') ? 'text-rose-500' : 'text-gray-700'}`}>
                {item.label}
                {(location.pathname === item.path || item.path === '/blog' && location.pathname.startsWith('/blog')) && <motion.div layoutId="activeTab" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-400 to-purple-400" />}
              </Link>)}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link to="/contact" className="btn-primary">
              <Heart className="inline-block w-4 h-4 mr-2" />
              Rendez-vous découverte
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 rounded-lg hover:bg-white/20 transition-colors">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && <motion.div initial={{
          opacity: 0,
          height: 0
        }} animate={{
          opacity: 1,
          height: 'auto'
        }} exit={{
          opacity: 0,
          height: 0
        }} className="lg:hidden mt-4 glass-effect rounded-2xl p-6">
              <div className="flex flex-col space-y-4">
                {navItems.map(item => <Link key={item.path} to={item.path} onClick={() => setIsMenuOpen(false)} className={`font-medium transition-colors duration-300 hover:text-rose-400 ${location.pathname === item.path ? 'text-rose-500' : 'text-gray-700'}`}>
                    {item.label}
                  </Link>)}
                <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="btn-primary text-center mt-4">
                  <Heart className="inline-block w-4 h-4 mr-2" />
                  Rendez-vous découverte
                </Link>
              </div>
            </motion.div>}
        </AnimatePresence>
      </nav>
    </motion.header>;
};
export default Header;