import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
const AboutHero = () => {
  return <section className="pt-32 pb-16 bg-gradient-to-br from-rose-50 via-purple-50 to-green-50 pattern-overlay">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }}>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              L'histoire de <span className="text-gradient">Chabrole</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">Passionnée de voyage et fascinée par la magie des rencontres, j’ai créé Events by Chabrole en 2019. Mon ambition : faire de chaque événement une aventure humaine inoubliable, où l’émotion et l’élégance se rencontrent.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="btn-primary">
                <Heart className="w-5 h-5 mr-2" />
                Rencontrons-nous
              </Link>
              <Link to="/portfolio" className="btn-secondary">
                Voir nos créations
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.3
        }} className="relative">
            <div className="floating-animation">
              <img className="rounded-3xl shadow-2xl w-full hover-lift" alt="Portrait de Chabrole, fondatrice d'Events by Chabrole" src="https://horizons-cdn.hostinger.com/028cab25-0f7b-4dd4-b69c-e34d1218cb84/306978756_625447769095096_5877737719770731892_n.-fDNqq.jpg" />
            </div>
            
            <motion.div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg max-w-xs" animate={{
            y: [0, -10, 0]
          }} transition={{
            duration: 4,
            repeat: Infinity
          }}>
              <p className="text-sm text-gray-600 italic">
                "Chaque célébration doit avoir une âme, raconter une histoire et créer des souvenirs impérissables."
              </p>
              <p className="text-xs text-gray-500 mt-2 font-semibold">- Chabrole Joséphine</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default AboutHero;