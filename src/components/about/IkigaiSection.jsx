import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
const IkigaiSection = () => {
  const ikigaiPillars = [{
    title: "Ce que nous aimons",
    description: "Créer des moments magiques et voir le bonheur dans les yeux de nos clients",
    color: "from-rose-400 to-pink-500"
  }, {
    title: "Ce pour quoi nous sommes doués",
    description: "Transformer les émotions en expériences tangibles et mémorables",
    color: "from-purple-400 to-indigo-500"
  }, {
    title: "Ce dont le monde a besoin",
    description: "Plus d’authenticité, de joie partagée et de moments à la fois simples et intenses",
    color: "from-green-400 to-teal-500"
  }, {
    title: "Ce qui nous fait vivre",
    description: "Votre bonheur et la satisfaction de créer des souvenirs durables",
    color: "from-yellow-400 to-orange-500"
  }];
  return <section className="section-padding bg-gradient-to-br from-purple-50 to-rose-50 pattern-overlay">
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
            Notre Vision <span className="text-gradient">Ikigai</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">L’Ikigai nous enseigne que le bonheur naît de l’harmonie entre ce que nous aimons, ce pour quoi nous avons du talent, ce dont le monde a besoin et ce qui peut nous faire vivre. À cette quête de sens, nous associons l’esthétique du wabi-sabi, qui célèbre la beauté de l’imperfection, la simplicité et le passage du temps. Ensemble, ces deux philosophies guident notre approche et nourrissent des créations sensibles, authentiques et profondément humaines</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ikigaiPillars.map((item, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 50
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: index * 0.1
        }} viewport={{
          once: true
        }} className="card-elegant text-center">
              <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-serif text-lg font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </motion.div>)}
        </div>
      </div>
    </section>;
};
export default IkigaiSection;