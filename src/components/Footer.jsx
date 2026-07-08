import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-gradient-to-br from-rose-50 to-purple-50 pattern-overlay">
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo & Mission */}
        <div className="lg:col-span-2">
          <div className="flex items-center space-x-3 mb-6">
            <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/028cab25-0f7b-4dd4-b69c-e34d1218cb84/b4e54a7d9278a0bae2aafbeea831a3f6.png" alt="Events by Chabrole Logo" className="h-12 w-auto" />
            <div>
                <span className="font-serif text-xl font-semibold text-gradient">
                  Events by Chabrole
                </span>
              <p className="text-sm text-gray-600 italic">Ikigai de l'événementiel</p>
            </div>
          </div>
          <p className="text-gray-600 mb-6 max-w-md">
            Nous donnons vie à vos moments précieux en créant des célébrations uniques,
            empreintes d'émotion et de sens. Chaque événement est une histoire que nous
            écrivons ensemble.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 rounded-full bg-rose-100 hover:bg-rose-200 transition-colors">
              <Instagram className="w-5 h-5 text-rose-600" />
            </a>
            <a href="#" className="p-2 rounded-full bg-rose-100 hover:bg-rose-200 transition-colors">
              <Facebook className="w-5 h-5 text-rose-600" />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
            <span className="font-serif text-lg font-semibold text-gray-800 mb-4 block">
              Navigation
            </span>
          <ul className="space-y-3">
            <li><Link to="/" className="text-gray-600 hover:text-rose-500 transition-colors">Accueil</Link></li>
            <li><Link to="/services" className="text-gray-600 hover:text-rose-500 transition-colors">Nos Services</Link></li>
            <li><Link to="/about" className="text-gray-600 hover:text-rose-500 transition-colors">À Propos</Link></li>
            <li><Link to="/portfolio" className="text-gray-600 hover:text-rose-500 transition-colors">Réalisations</Link></li>
            <li><Link to="/blog" className="text-gray-600 hover:text-rose-500 transition-colors">Blog</Link></li>
            <li><Link to="/contact" className="text-gray-600 hover:text-rose-500 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
            <span className="font-serif text-lg font-semibold text-gray-800 mb-4 block">
              Contact
            </span>
          <ul className="space-y-3">
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-rose-500" />
              <span className="text-gray-600">hello@eventsbychabrole.fr</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-rose-500" />
              <span className="text-gray-600">+33 7 51 59 O5 11</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-rose-500" />
              <span className="text-gray-600">+4I 79 541 18 58</span>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-rose-500" />
              <span className="text-gray-600">France - Suisse </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-rose-200 mt-12 pt-8 text-center">
        <p className="text-gray-600 flex items-center justify-center">
          © 2025 Events by Chabrole. Créé avec
          <Heart className="w-4 h-4 mx-1 text-rose-500" />
          pour sublimer vos moments précieux.
        </p>
      </div>
    </div>
  </footer>;
};
export default Footer;