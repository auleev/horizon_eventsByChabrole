import React from 'react';
import { motion } from 'framer-motion';
const StorySection = () => {
  return <section className="section-padding">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 50
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Une passion devenue <span className="text-gradient">vocation</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{
            opacity: 0,
            x: -50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8
          }} viewport={{
            once: true
          }}>
              <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-4">
                Les débuts d'une aventure
              </h3>
              <p className="text-gray-600 mb-4">Au fil de mes voyages, j’ai découvert bien plus que des paysages : une véritable sensibilité pour l’art de recevoir, de sublimer une ambiance, de créer ces instants suspendus qui marquent les mémoires. Chaque destination était une école de vie, m’enseignant l’organisation, l’adaptation et la puissance des émotions partagées. Peu à peu, ce goût s’est transformé en évidence : l’événementiel serait mon moyen de faire voyager les autres, sans qu’ils aient besoin de franchir de frontières.</p>
              <p className="text-gray-600">Puis est venue ma rencontre avec l’Ikigai, cette philosophie japonaise qui révèle notre raison d'être. Elle a tout éclairé : ma mission était là, limpide. Créer des événements qui ont du sens, qui rassemblent les êtres et laissent une empreinte sincère dans le cœur de chacun.</p>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8,
            delay: 0.2
          }} viewport={{
            once: true
          }}>
              <img className="rounded-2xl shadow-lg w-full" alt="Première création de Chabrole - anniversaire d'enfant magique" src="https://horizons-cdn.hostinger.com/028cab25-0f7b-4dd4-b69c-e34d1218cb84/299380039_730388284732867_1731695886976760485_n.-whsD1.jpg" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{
            opacity: 0,
            x: -50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8
          }} viewport={{
            once: true
          }} className="order-2 md:order-1">
              <img className="rounded-2xl shadow-lg w-full" alt="Chabrole en action lors de l'organisation d'un événement" src="https://horizons-cdn.hostinger.com/028cab25-0f7b-4dd4-b69c-e34d1218cb84/318129461_111914365091640_3305375458489880694_n.-EA6gE.jpg" />
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8,
            delay: 0.2
          }} viewport={{
            once: true
          }} className="order-1 md:order-2">
              <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-4">
                Une approche unique
              </h3>
              <p className="text-gray-600 mb-4">
                Contrairement aux agences traditionnelles, je ne crée pas des événements, 
                je donne vie à des émotions. Chaque projet commence par une écoute profonde 
                de vos envies, de votre histoire, de ce qui vous rend unique.
              </p>
              <p className="text-gray-600">
                Mon accompagnement va bien au-delà de la simple organisation. Je vous guide 
                avec bienveillance, je prends soin de chaque détail et je m'assure que votre 
                célébration reflète parfaitement qui vous êtes.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>;
};
export default StorySection;