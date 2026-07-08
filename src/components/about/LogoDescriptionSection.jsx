import React from 'react';
import { motion } from 'framer-motion';
import { Camera, UtensilsCrossed, Heart } from 'lucide-react';
const LogoDescriptionSection = () => {
  return <section className="section-padding">
      <div className="container mx-auto px-4">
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
            L'Art de l'Événement Parfait
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Notre logo d'événementiel s'inspire de l'Ikigai japonais, cette philosophie millénaire qui révèle l'équilibre parfait entre passion, mission, vocation et profession.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          scale: 0.8
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.8,
          type: 'spring'
        }} viewport={{
          once: true
        }} className="flex justify-center">
            <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/028cab25-0f7b-4dd4-b69c-e34d1218cb84/b4e54a7d9278a0bae2aafbeea831a3f6.png" alt="Logo Events by Chabrole - Inspiration Ikigai" className="w-64 h-64 md:w-80 md:h-80" />
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }}>
            <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-4">L'Ikigai au Cœur de Votre Événement</h3>
            <p className="text-gray-600 mb-4">
              Les cercles concentriques symbolisent les quatre dimensions essentielles d'un événement réussi :
            </p>
            <ul className="space-y-2 text-gray-600 mb-4 pl-5 list-disc marker:text-rose-400">
              <li><strong>Ce que vous aimez</strong> (vos goûts, votre style)</li>
              <li><strong>Ce pour quoi nous sommes experts</strong> (notre savoir-faire événementiel)</li>
              <li><strong>Ce dont vos invités ont besoin</strong> (expériences mémorables)</li>
              <li><strong>Ce qui fait vivre votre projet</strong> (budget, timing, objectifs)</li>
            </ul>
            <p className="font-semibold text-gray-700"></p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mt-20">
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} viewport={{
          once: true
        }} className="card-elegant">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-gray-800">Une Identité Visuelle à Double Lecture</h3>
            </div>
            <h4 className="font-semibold text-lg text-gray-700 mt-4">L'Objectif Photo : Capturer l'Émotion</h4>
            <p className="text-gray-600 mt-2">
              Les coins qui encadrent évoquent un objectif photographique prêt à immortaliser :
            </p>
            <ul className="space-y-1 text-gray-600 mt-2 pl-5 list-disc marker:text-rose-400">
              <li>La complicité et la fierté de vos équipes lors d’une réussite</li>
              <li>L’énergie et les éclats de rire pendant vos séminaires et team building</li>
              <li>Les moments clés d’un lancement, d’une conférence ou d’une remise de prix</li>
            </ul>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} viewport={{
          once: true
        }} className="card-elegant">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center">
                <UtensilsCrossed className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-gray-800">La Table Parfaite : L'Art de Recevoir</h3>
            </div>
            <p className="text-gray-600 mt-2">
              Vue du dessus, notre logo révèle une table élégamment dressée. Chaque cercle devient une assiette disposée avec soin, métaphore de notre expertise en organisation d'événements haut de gamme.
            </p>
            <p className="text-gray-600 italic mt-4">"Un bel événement, comme une belle table, commence par l'art de recevoir avec intention."</p>
          </motion.div>
        </div>

        <motion.div initial={{
        opacity: 0,
        y: 50
      }} whileInView={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4
      }} viewport={{
        once: true
      }} className="mt-20 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-rose-400 to-purple-500 rounded-full p-4 mb-6">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-4">Notre Promesse : Events by Chabrole</h3>
          <p className="text-gray-600 mb-4">Nous créons des expériences événementielles :</p>
          <div className="flex flex-wrap justify-center gap-4 text-gray-700">
            <span className="bg-rose-100 px-4 py-2 rounded-full">Chaleureuses</span>
            <span className="bg-purple-100 px-4 py-2 rounded-full">Élégantes</span>
            <span className="bg-green-100 px-4 py-2 rounded-full">Structurées</span>
            <span className="bg-yellow-100 px-4 py-2 rounded-full">Inoubliables</span>
          </div>
          <p className="text-gray-600 mt-6"></p>
        </motion.div>
      </div>
    </section>;
};
export default LogoDescriptionSection;