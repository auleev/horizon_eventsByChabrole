import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, ArrowRight, Sparkles, Calendar, Users } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
const Home = () => {
  const {
    toast
  } = useToast();
  const handleCTAClick = () => {
    toast({
      title: "🚧 Cette fonctionnalité n'est pas encore implémentée",
      description: "Mais ne vous inquiétez pas ! Vous pouvez la demander dans votre prochaine requête ! 🚀"
    });
  };
  const services = [{
    title: "L'Éclat des Moments Préférés",
    subtitle: "Anniversaires sur mesure",
    description: "Transformez chaque année de vie en célébration mémorable",
    icon: <Sparkles className="w-8 h-8" />,
    color: "from-rose-400 to-pink-500"
  }, {
    title: "La Pureté des Nouveaux Départs",
    subtitle: "Baptêmes & cérémonies",
    description: "Accueillez les nouveaux commencements avec grâce",
    icon: <Heart className="w-8 h-8" />,
    color: "from-purple-400 to-indigo-500"
  }, {
    title: "L'Envol des Sens",
    subtitle: "EVJF inoubliables",
    description: "Célébrez l'amitié avant le grand jour",
    icon: <Star className="w-8 h-8" />,
    color: "from-pink-400 to-rose-500"
  }, {
    title: "L'Art de Recevoir",
    subtitle: "Repas intimistes",
    description: "Créez des moments de partage authentiques",
    icon: <Users className="w-8 h-8" />,
    color: "from-green-400 to-teal-500"
  }];
  const testimonials = [{
    text: "Chabrole a transformé l'anniversaire de ma fille en véritable conte de fées. Chaque détail était pensé avec amour.",
    author: "Marie L.",
    event: "Anniversaire 5 ans"
  }, {
    text: "Un EVJF magique ! Mes amies en parlent encore. L'organisation était parfaite, l'émotion au rendez-vous.",
    author: "Sophie M.",
    event: "EVJF"
  }, {
    text: "Le baptême de notre petit ange était exactement comme nous l'avions rêvé. Merci pour cette journée parfaite.",
    author: "Claire & Thomas",
    event: "Baptême"
  }];
  return <>
    <Helmet>
      <title>Organisation d'Événements Inoubliables | Events Management by Chabrole</title>
      <meta name="description" content="Events by Chabrole, votre event manager pour l'organisation d'événements privés (fête, EVJF, chef à domicile) à Paris, Lyon, Genève. Donnez du sens à vos célébrations." />
    </Helmet>

    {/* Hero Section */}
    <section className="min-h-screen flex items-center justify-center pattern-overlay relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50/80 via-purple-50/60 to-green-50/80"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
            opacity: 0,
            x: -50
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8
          }} className="text-center lg:text-left">
            <motion.h1 className="font-serif text-4xl md:text-6xl font-bold text-gray-800 mb-6 text-shadow" initial={{
              opacity: 0,
              y: 30
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.2
            }}>
              Où vos émotions deviennent des
              <span className="text-gradient block">célébrations inoubliables</span>
            </motion.h1>

            <motion.p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0" initial={{
              opacity: 0,
              y: 30
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.4
            }}>Nous créons des évènements sur mesure, portés par nos valeurs et votre histoire. Inspiré par la philosophie Ikigai, nous mettons du sens, de la beauté et de l'authenticité au coeur de chaque évènement.</motion.p>

            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start" initial={{
              opacity: 0,
              y: 30
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.6
            }}>
              <Link to="/contact" className="btn-primary">
                <Heart className="inline-block w-5 h-5 mr-2" />
                Rendez-vous découverte gratuit
              </Link>
              <Link to="/services" className="btn-secondary">
                Découvrir nos services
                <ArrowRight className="inline-block w-4 h-4 ml-2" />
              </Link>
            </motion.div>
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
              <img className="rounded-3xl shadow-2xl w-full max-w-lg mx-auto hover-lift" alt="Événement élégant organisé par Chabrole" src="https://horizons-cdn.hostinger.com/028cab25-0f7b-4dd4-b69c-e34d1218cb84/280180211_1206709243497647_4540335635747318676_n.-9227M.jpg" />
            </div>

            {/* Floating elements */}
            <motion.div className="absolute -top-4 -right-4 bg-white/80 backdrop-blur-sm rounded-full p-4 shadow-lg" animate={{
              y: [0, -10, 0]
            }} transition={{
              duration: 4,
              repeat: Infinity
            }}>
              <Sparkles className="w-6 h-6 text-rose-500" />
            </motion.div>

            <motion.div className="absolute -bottom-4 -left-4 bg-white/80 backdrop-blur-sm rounded-full p-4 shadow-lg" animate={{
              y: [0, 10, 0]
            }} transition={{
              duration: 3,
              repeat: Infinity
            }}>
              <Heart className="w-6 h-6 text-purple-500" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Ikigai Philosophy Section */}
    <section className="section-padding bg-gradient-to-r from-rose-50 to-purple-50">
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
        }} className="text-center max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Notre Philosophie <span className="text-gradient">Ikigai</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Inspirée par la philosophie japonaise de l’Ikigai, notre approche place le sens et l’impact au cœur de chaque événement professionnel.
            Chaque projet vise à engager vos équipes, valoriser votre marque et créer des expériences mémorables.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="card-elegant text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">L’Humain au Centre</h3>
              <p className="text-gray-600">Nous plaçons vos collaborateurs, partenaires et participants au cœur de l’expérience, pour des relations authentiques et un engagement durable.</p>
            </div>
            <div className="card-elegant text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">Le Sens dans Chaque Détail</h3>
              <p className="text-gray-600">Chaque choix stratégique – lieu, rythme, contenu – est pensé pour renforcer votre message et maximiser l’impact de votre événement.</p>
            </div>
            <div className="card-elegant text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3">L’Élégance de la Justesse</h3>
              <p className="text-gray-600">Nous allions esthétisme et efficacité pour créer des événements raffinés et mémorables, sans superflu, avec un impact clair et professionnel.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Services Preview */}
    <section className="section-padding">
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
            Nos <span className="text-gradient">Solutions Évènementielles</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez nos services corporate, chacun conçu pour créer
            des expériences uniques et mémorables.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => <motion.div key={index} initial={{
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
          }} className="card-elegant text-center group cursor-pointer" onClick={handleCTAClick}>
            <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
              {React.cloneElement(service.icon, {
                className: "w-8 h-8 text-white"
              })}
            </div>
            <h3 className="font-serif text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-sm text-gray-500 mb-3">{service.subtitle}</p>
            <p className="text-gray-600">{service.description}</p>
            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-rose-500 font-medium">Découvrir →</span>
            </div>
          </motion.div>)}
        </div>

        <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.5
        }} viewport={{
          once: true
        }} className="text-center mt-12">
          <Link to="/services" className="btn-primary">
            <Calendar className="inline-block w-5 h-5 mr-2" />
            Voir tous nos services
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="section-padding bg-gradient-to-br from-purple-50 to-rose-50 pattern-overlay">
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
            Ils nous font <span className="text-gradient">confiance</span>
          </h2>
          <p className="text-lg text-gray-600">
            Découvrez les témoignages de nos clients qui ont vécu des moments magiques
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 50
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8,
            delay: index * 0.2
          }} viewport={{
            once: true
          }} className="card-elegant">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
            </div>
            <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
            <div className="border-t pt-4">
              <p className="font-semibold text-gray-800">{testimonial.author}</p>
              <p className="text-sm text-gray-500">{testimonial.event}</p>
            </div>
          </motion.div>)}
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="section-padding bg-gradient-to-r from-rose-400 via-purple-400 to-indigo-400 text-white text-center">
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
        }} className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Prêt à vous lancer ? </h2>
          <p className="text-lg mb-8 opacity-90">
            Offrez-vous un rendez-vous découverte gratuit et sans engagement.
            Ensemble, donnons vie à vos émotions les plus précieuses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
              <Heart className="w-5 h-5 mr-2" />
              Réserver mon rendez-vous gratuit
            </Link>
            <button onClick={handleCTAClick} className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-colors">
              Demander un devis personnalisé
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  </>;
};
export default Home;