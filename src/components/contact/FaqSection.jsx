import React from 'react';
import { motion } from 'framer-motion';

const FaqSection = () => {
  const faqs = [
    {
      question: "Le rendez-vous découverte est-il vraiment gratuit ?",
      answer: "Absolument ! C'est un moment d'échange sans engagement où nous apprenons à nous connaître et découvrons ensemble vos envies."
    },
    {
      question: "Combien de temps à l'avance dois-je vous contacter ?",
      answer: "Idéalement 2-3 mois avant votre événement, mais nous pouvons aussi organiser des projets plus urgents selon notre disponibilité."
    },
    {
      question: "Intervenez-vous partout en France ?",
      answer: "Oui, nous nous déplaçons dans toute la France. Les frais de déplacement sont inclus dans nos devis personnalisés."
    },
    {
      question: "Proposez-vous des forfaits ou tout est-il sur mesure ?",
      answer: "Chaque projet est unique ! Nous créons des devis personnalisés adaptés à vos envies, votre budget et vos besoins spécifiques."
    },
    {
      question: "Que se passe-t-il si je dois annuler mon événement ?",
      answer: "Nous comprenons que les imprévus arrivent. Nos conditions d'annulation sont flexibles et adaptées à chaque situation."
    },
    {
      question: "Puis-je voir d'autres réalisations que celles du portfolio ?",
      answer: "Bien sûr ! Lors de notre rendez-vous, nous pourrons vous montrer d'autres créations et vous mettre en contact avec d'anciens clients."
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-purple-50 to-rose-50 pattern-overlay">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Questions <span className="text-gradient">fréquentes</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nous répondons aux questions les plus courantes pour vous aider 
            à mieux comprendre notre approche et nos services.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-elegant"
            >
              <h3 className="font-semibold text-gray-800 mb-3">{faq.question}</h3>
              <p className="text-gray-600 text-sm">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;