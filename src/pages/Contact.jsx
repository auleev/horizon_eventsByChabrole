import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Calendar, MessageCircle } from 'lucide-react';
import ContactForm from '@/components/contact/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo';
import FaqSection from '@/components/contact/FaqSection';

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Contactez votre Event Planner (Paris, Lyon, Genève) | Events by Chabrole</title>
        <meta name="description" content="Contactez Events by Chabrole pour votre rendez-vous découverte gratuit. Créons ensemble votre événement privé sur mesure (fête, EVJF, chef à domicile) à Paris, Lyon, Genève, Lausanne et en Bretagne." />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-rose-50 via-purple-50 to-green-50 pattern-overlay">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Concevons ensemble votre <span className="text-gradient">événement d’entreprise sur-mesure</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Chaque projet débute par un échange stratégique. Partagez vos objectifs, votre culture d’entreprise et vos ambitions,
              et découvrons ensemble comment créer un événement impactant et mémorable pour vos équipes et partenaires.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
                <Heart className="w-5 h-5 text-rose-500 mr-2" />
                <span className="text-gray-700">Rendez-vous stratégique</span>
              </div>
              <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
                <Calendar className="w-5 h-5 text-purple-500 mr-2" />
                <span className="text-gray-700">Sans engagement</span>
              </div>
              <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
                <MessageCircle className="w-5 h-5 text-pink-500 mr-2" />
                <span className="text-gray-700">Échange personnalisé</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            <ContactInfo />
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
};

export default Contact;