import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, Sparkles, Users, Calendar, ArrowRight, Quote } from 'lucide-react';
const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const categories = [{
    id: 'all',
    label: 'Toutes nos créations'
  }, {
    id: 'anniversaires',
    label: 'Anniversaires'
  }, {
    id: 'baptemes',
    label: 'Baptêmes'
  }, {
    id: 'evjf',
    label: 'EVJF'
  }, {
    id: 'repas',
    label: 'Repas intimistes'
  }];
  const projects = [{
    id: 1,
    title: "L'Anniversaire Enchanté de Luna",
    category: 'anniversaires',
    description: "Un 5ème anniversaire sur le thème des licornes, transformé en véritable conte de fées avec des couleurs pastel et une décoration féerique.",
    story: "Luna rêvait d'un anniversaire magique avec ses amies. Nous avons créé un univers enchanté avec des ballons irisés, une arche florale pastel et des activités créatives. Le moment le plus émouvant ? Quand Luna a soufflé ses bougies, ses yeux brillaient de pure joie.",
    testimonial: {
      text: "Ma fille en parle encore 6 mois après ! Chabrole a réussi à créer exactement l'ambiance que Luna avait imaginée. Chaque détail était pensé avec amour.",
      author: "Marie L., maman de Luna"
    },
    tags: ['Enfant', 'Licornes', 'Pastel', 'Créatif'],
    color: 'from-pink-400 to-purple-500'
  }, {
    id: 2,
    title: "Le Baptême de Gabriel",
    category: 'baptemes',
    description: "Une cérémonie empreinte de douceur et de spiritualité, avec une décoration florale blanche et des touches dorées délicates.",
    story: "Pour accueillir Gabriel dans la foi, nous avons créé une atmosphère de recueillement et de joie. Des compositions florales blanches, des bougies dorées et une table de réception raffinée ont marqué cette journée si spéciale pour toute la famille.",
    testimonial: {
      text: "Un moment parfait, exactement comme nous l'avions rêvé. L'organisation était impeccable et l'émotion au rendez-vous.",
      author: "Claire & Thomas, parents de Gabriel"
    },
    tags: ['Spirituel', 'Blanc & Or', 'Famille', 'Émotion'],
    color: 'from-blue-400 to-indigo-500'
  }, {
    id: 3,
    title: "EVJF Bohème de Sarah",
    category: 'evjf',
    description: "Un enterrement de vie de jeune fille dans l'esprit bohème chic, avec un pique-nique élégant et des activités créatives entre amies.",
    story: "Sarah souhaitait un EVJF authentique et chaleureux. Nous avons organisé un pique-nique bohème dans un cadre naturel, avec des coussins colorés, des fleurs séchées et un atelier de création de bijoux. L'amitié était à l'honneur !",
    testimonial: {
      text: "Un EVJF inoubliable ! Mes amies en parlent encore. L'ambiance était parfaite, détendue et pleine d'amour.",
      author: "Sarah M., future mariée"
    },
    tags: ['Bohème', 'Nature', 'Amitié', 'Créatif'],
    color: 'from-green-400 to-teal-500'
  }, {
    id: 4,
    title: "Dîner Romantique d'Anniversaire de Mariage",
    category: 'repas',
    description: "Un repas intimiste pour célébrer 10 ans de mariage, dans une ambiance feutrée avec bougies et roses anciennes.",
    story: "Pour leurs 10 ans de mariage, Émilie et Pierre souhaitaient retrouver l'intimité de leurs débuts. Nous avons créé un dîner aux chandelles dans leur jardin, avec une table dressée raffinée et un menu gastronomique. Un moment de pure complicité.",
    testimonial: {
      text: "Nous nous sommes sentis comme lors de notre premier rendez-vous ! Merci d'avoir rendu cette soirée si spéciale.",
      author: "Émilie & Pierre"
    },
    tags: ['Romantique', 'Intimiste', 'Chandelles', 'Gastronomie'],
    color: 'from-rose-400 to-pink-500'
  }, {
    id: 5,
    title: "Les 30 ans Vintage de Camille",
    category: 'anniversaires',
    description: "Une fête d'anniversaire sur le thème vintage années 20, avec une décoration art déco et une ambiance gatsby.",
    story: "Camille rêvait d'une fête glamour pour ses 30 ans. Nous avons recréé l'ambiance des années folles avec des plumes, des perles, des dorures et une playlist jazz. Ses invités sont venus en tenue d'époque pour une soirée mémorable !",
    testimonial: {
      text: "Une soirée absolument magique ! J'ai eu l'impression d'être dans un film. Tous mes invités ont adoré l'ambiance.",
      author: "Camille R."
    },
    tags: ['Vintage', 'Années 20', 'Glamour', 'Art Déco'],
    color: 'from-yellow-400 to-orange-500'
  }, {
    id: 6,
    title: "EVJF Spa & Détente de Julie",
    category: 'evjf',
    description: "Un enterrement de vie de jeune fille axé sur le bien-être, avec spa à domicile et brunch healthy entre copines.",
    story: "Julie voulait un EVJF relaxant avant son mariage. Nous avons organisé une journée spa à domicile avec massages, soins du visage, manucures et un brunch healthy. Une bulle de détente et de complicité féminine parfaite.",
    testimonial: {
      text: "Exactement ce dont j'avais besoin avant le stress du mariage ! Une journée de pure détente avec mes meilleures amies.",
      author: "Julie T., future mariée"
    },
    tags: ['Spa', 'Détente', 'Bien-être', 'Brunch'],
    color: 'from-purple-400 to-pink-500'
  }];
  const filteredProjects = selectedCategory === 'all' ? projects : projects.filter(project => project.category === selectedCategory);
  return <>
    <Helmet>
      <title>Nos Réalisations (EVJF, Fêtes) à Paris, Lyon, Genève | Events by Chabrole</title>
      <meta name="description" content="Découvrez nos plus belles créations : anniversaires, baptêmes, EVJF, repas intimistes. Chaque événement raconte une histoire unique et émouvante. Event planner à Paris, Lyon, Genève, Lausanne et en Bretagne." />
    </Helmet>

    {/* Hero Section */}
    <section className="pt-32 pb-16 bg-gradient-to-br from-rose-50 via-purple-50 to-green-50 pattern-overlay">
      <div className="container mx-auto px-4">
        <motion.div initial={{
          opacity: 0,
          y: 50
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="text-center max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Nos <span className="text-gradient">Réalisations</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Chaque événement que nous créons raconte une histoire unique, porte une émotion particulière
            et laisse des souvenirs impérissables. Découvrez quelques-unes de nos plus belles créations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
              <Heart className="w-5 h-5 text-rose-500 mr-2" />
              <span className="text-gray-700">Histoires authentiques</span>
            </div>
            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
              <Sparkles className="w-5 h-5 text-purple-500 mr-2" />
              <span className="text-gray-700">Émotions vraies</span>
            </div>
            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
              <Star className="w-5 h-5 text-pink-500 mr-2" />
              <span className="text-gray-700">Souvenirs durables</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Filter Categories */}
    <section className="py-8 bg-white/50 backdrop-blur-sm sticky top-24 z-40">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map(category => <button key={category.id} onClick={() => setSelectedCategory(category.id)} className={`px-6 py-3 rounded-full font-medium transition-all ${selectedCategory === category.id ? 'bg-gradient-to-r from-rose-400 to-purple-500 text-white shadow-lg' : 'bg-white/80 text-gray-600 hover:bg-white hover:text-gray-800'}`}>
            {category.label}
          </button>)}
        </div>
      </div>
    </section>

    {/* Projects Grid */}
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div key={selectedCategory} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -20
          }} transition={{
            duration: 0.5
          }} className="space-y-20">
            {filteredProjects.map((project, index) => <motion.div key={project.id} initial={{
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
            }} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              {/* Image */}
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="relative group">
                  <img className="rounded-3xl shadow-2xl w-full hover-lift" alt={`${project.title} - Réalisation Events by Chabrole`} src="https://horizons-cdn.hostinger.com/028cab25-0f7b-4dd4-b69c-e34d1218cb84/280434396_522624252694792_948089339910212518_n.-uMe7g.jpg" />

                  {/* Category badge */}
                  <div className={`absolute top-4 left-4 bg-gradient-to-r ${project.color} text-white px-4 py-2 rounded-full text-sm font-medium`}>
                    {categories.find(cat => cat.id === project.category)?.label}
                  </div>

                  {/* Tags */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => <span key={tagIndex} className="bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                            {tag}
                          </span>)}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <div className="space-y-6">
                  <div>
                    <h2 className="font-serif text-3xl font-bold text-gray-800 mb-3">
                      {project.title}
                    </h2>
                    <p className="text-lg text-gray-600">{project.description}</p>
                  </div>

                  <div className="card-elegant">
                    <h3 className="font-serif text-xl font-semibold text-gray-800 mb-3 flex items-center">
                      <Heart className="w-5 h-5 text-rose-500 mr-2" />
                      L'histoire de cet événement
                    </h3>
                    <p className="text-gray-600 italic">{project.story}</p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-rose-50 rounded-2xl p-6">
                    <div className="flex items-start space-x-4">
                      <Quote className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-gray-700 italic mb-3">"{project.testimonial.text}"</p>
                        <p className="text-sm font-semibold text-gray-800">
                          — {project.testimonial.author}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
                    </div>
                    <span className="text-gray-600 font-medium">Satisfaction client</span>
                  </div>
                </div>
              </div>
            </motion.div>)}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>

    {/* Stats Section */}
    <section className="section-padding bg-gradient-to-r from-rose-400 via-purple-400 to-indigo-400 text-white">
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
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Chaque événement compte
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Derrière chaque chiffre se cache une histoire, une émotion, un moment précieux
            que nous avons eu l'honneur de créer avec vous.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[{
            number: "10+",
            label: "Événements créés",
            icon: <Calendar className="w-8 h-8" />
          }, {
            number: "98%",
            label: "Clients satisfaits",
            icon: <Heart className="w-8 h-8" />
          }, {
            number: "500+",
            label: "Sourires provoqués",
            icon: <Sparkles className="w-8 h-8" />
          }, {
            number: "∞",
            label: "Souvenirs créés",
            icon: <Star className="w-8 h-8" />
          }].map((stat, index) => <motion.div key={index} initial={{
            opacity: 0,
            scale: 0.5
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.8,
            delay: index * 0.1
          }} viewport={{
            once: true
          }} className="text-center">
            <div className="flex justify-center mb-4">
              {stat.icon}
            </div>
            <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
            <div className="text-sm opacity-90">{stat.label}</div>
          </motion.div>)}
        </div>
      </div>
    </section>

    {/* Process Highlight */}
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
            Comment naissent ces <span className="text-gradient">créations</span> ?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Chaque projet suit notre processus unique, pensé pour transformer vos émotions
            en expériences tangibles et mémorables.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Heart className="w-8 h-8" />,
              title: "Analyse & Compréhension",
              description: "Définir vos objectifs et besoins pour un événement pertinent et impactant."
            },
            {
              icon: <Sparkles className="w-8 h-8" />,
              title: "Conception & Stratégie",
              description: "Transformer vos objectifs en concept sur-mesure et expérience participant optimisée."
            },
            {
              icon: <Star className="w-8 h-8" />,
              title: "Exécution & Impact",
              description: "Orchestrer l’événement avec fluidité et élégance pour un impact maximal."
            }
          ].map((step, index) => <motion.div key={index} initial={{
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
          }} className="card-elegant text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              {React.cloneElement(step.icon, {
                className: "w-8 h-8 text-white"
              })}
            </div>
            <h3 className="font-serif text-xl font-semibold mb-3">{step.title}</h3>
            <p className="text-gray-600">{step.description}</p>
          </motion.div>)}
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="section-padding text-center">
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
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Votre histoire sera-t-elle la prochaine ?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Chaque projet que nous créons est unique, comme vous. Rencontrons-nous pour
            donner vie à votre célébration de rêve et créer ensemble des souvenirs impérissables.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              <Heart className="w-5 h-5 mr-2" />
              Créer mon événement de rêve
            </Link>
            <Link to="/services" className="btn-secondary">
              Découvrir nos services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  </>;
};
export default Portfolio;