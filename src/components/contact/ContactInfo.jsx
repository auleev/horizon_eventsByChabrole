import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageCircle, Instagram, Facebook, Heart } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ContactInfo = () => {
  const { toast } = useToast();

  const handleWhatsAppClick = () => {
    toast({
      title: "🚧 Cette fonctionnalité n'est pas encore implémentée",
      description: "Mais ne vous inquiétez pas ! Vous pouvez la demander dans votre prochaine requête ! 🚀",
    });
  };

  const handleCallClick = () => {
    toast({
      title: "🚧 Cette fonctionnalité n'est pas encore implémentée",
      description: "Mais ne vous inquiétez pas ! Vous pouvez la demander dans votre prochaine requête ! 🚀",
    });
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="card-elegant"
      >
        <h3 className="font-serif text-xl font-semibold text-gray-800 mb-6">
          Contact direct
        </h3>
        <div className="space-y-4">
          <button
            onClick={handleCallClick}
            className="w-full flex items-center p-4 bg-gradient-to-r from-green-400 to-green-500 text-white rounded-lg hover:from-green-500 hover:to-green-600 transition-colors"
          >
            <Phone className="w-5 h-5 mr-3" />
            <div className="text-left">
              <div className="font-semibold">Appel découverte</div>
              <div className="text-sm opacity-90">Sans engagement</div>
            </div>
          </button>

          <button
            onClick={handleWhatsAppClick}
            className="w-full flex items-center p-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-colors"
          >
            <MessageCircle className="w-5 h-5 mr-3" />
            <div className="text-left">
              <div className="font-semibold">WhatsApp</div>
              <div className="text-sm opacity-90">Réponse rapide</div>
            </div>
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="card-elegant"
      >
        <h3 className="font-serif text-xl font-semibold text-gray-800 mb-6">
          Informations
        </h3>
        <div className="space-y-4">
          <div className="flex items-center">
            <Mail className="w-5 h-5 text-rose-500 mr-3 flex-shrink-0" />
            <div>
              <div className="font-medium">Email</div>
              <div className="text-gray-600">hello@eventsbychabrole.fr</div>
            </div>
          </div>
          <div className="flex items-center">
            <Phone className="w-5 h-5 text-rose-500 mr-3 flex-shrink-0" />
            <div>
              <div className="font-medium">Téléphone</div>
              <div className="text-gray-600">+33 7 51 59 O5 11</div>
              <div className="text-gray-600">+4I 79 541 18 58</div>
            </div>
          </div>
          <div className="flex items-center">
            <MapPin className="w-5 h-5 text-rose-500 mr-3 flex-shrink-0" />
            <div>
              <div className="font-medium">Zone d'intervention</div>
              <div className="text-gray-600">France Suisse</div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="card-elegant"
      >
        <h3 className="font-serif text-xl font-semibold text-gray-800 mb-6">
          Suivez-nous
        </h3>
        <div className="flex space-x-4">
          <a
            href="#"
            className="flex-1 flex items-center justify-center p-3 bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-lg hover:from-pink-500 hover:to-purple-600 transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="flex-1 flex items-center justify-center p-3 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-lg hover:from-blue-500 hover:to-blue-600 transition-colors"
          >
            <Facebook className="w-5 h-5" />
          </a>
        </div>
        <p className="text-sm text-gray-600 mt-4 text-center">
          Découvrez nos dernières créations et inspirations
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl p-6 text-center"
      >
        <Heart className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="font-serif text-lg font-semibold text-gray-800 mb-2">
          Notre promesse
        </h3>
        <p className="text-gray-600 text-sm">
          Un rendez-vous découverte gratuit et sans engagement.
          Nous prenons le temps de vous écouter et de comprendre vos envies.
        </p>
      </motion.div>
    </div>
  );
};

export default ContactInfo;