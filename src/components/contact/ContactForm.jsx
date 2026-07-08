import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Send } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: '',
    howDidYouHear: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 Cette fonctionnalité n'est pas encore implémentée",
      description: "Mais ne vous inquiétez pas ! Vous pouvez la demander dans votre prochaine requête ! 🚀",
    });
  };

  const eventTypes = [
    'Soirée d’entreprise',
    'Cocktail professionnel',
    'Dîner d’affaires',
    'Lancement de produit',
    'Team building',
    'Conférence / Séminaire',
    'Réunion VIP / Networking',
    'Mariage intimiste',
    'Repas avec chef à domicile'
  ];

  const hearAboutUs = [
    'Réseaux sociaux',
    'Bouche à oreille',
    'Recherche Google',
    'Recommandation',
    'Autre'
  ];

  return (
      <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="card-elegant"
      >
        <h2 className="font-serif text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Heart className="w-6 h-6 text-rose-500 mr-3" />
          Parlez-nous de votre projet
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                Prénom *
              </label>
              <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-colors"
                  placeholder="Votre prénom"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                Nom *
              </label>
              <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-colors"
                  placeholder="Votre nom"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-colors"
                  placeholder="votre@email.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone
              </label>
              <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-colors"
                  placeholder="06 XX XX XX XX"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="eventType" className="block text-sm font-medium text-gray-700 mb-2">
                Type d'événement *
              </label>
              <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-colors"
              >
                <option value="">Sélectionnez un type</option>
                {eventTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="eventDate" className="block text-sm font-medium text-gray-700 mb-2">
                Date envisagée
              </label>
              <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
              Parlez-nous de votre projet *
            </label>
            <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-colors resize-none"
                placeholder="Décrivez vos objectifs, le type d’événement, l’ambiance souhaitée, le nombre de participants et vos besoins spécifiques..."
            />
          </div>

          <div>
            <label htmlFor="howDidYouHear" className="block text-sm font-medium text-gray-700 mb-2">
              Comment nous avez-vous connus ?
            </label>
            <select
                id="howDidYouHear"
                name="howDidYouHear"
                value={formData.howDidYouHear}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-colors"
            >
              <option value="">Sélectionnez une option</option>
              {hearAboutUs.map((option) => (
                  <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <button
              type="submit"
              className="w-full btn-primary text-center"
          >
            <Send className="w-5 h-5 mr-2" />
            Envoyer ma demande
          </button>

          <p className="text-sm text-gray-500 text-center">
            * Champs obligatoires. Nous vous répondrons dans les 24h.
          </p>
        </form>
      </motion.div>
  );
};

export default ContactForm;