import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles, Users } from 'lucide-react';

const ValuesSection = () => {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Authenticité",
      description: "Chaque événement reflète votre personnalité unique et vos valeurs profondes."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Excellence",
      description: "Un niveau de service irréprochable pour des célébrations parfaites."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Bienveillance",
      description: "Un accompagnement humain et chaleureux tout au long de votre projet."
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Créativité",
      description: "Des idées originales pour rendre chaque moment absolument unique."
    }
  ];

  return (
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Nos <span className="text-gradient">Valeurs</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quatre piliers fondamentaux qui guident notre approche et garantissent 
            l'excellence de chaque célébration que nous créons.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-elegant text-center group hover:scale-105 transition-transform"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                {React.cloneElement(value.icon, { className: "w-8 h-8 text-white" })}
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;