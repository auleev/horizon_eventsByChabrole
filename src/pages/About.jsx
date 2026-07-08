import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import AboutHero from '@/components/about/AboutHero';
import StorySection from '@/components/about/StorySection';
import IkigaiSection from '@/components/about/IkigaiSection';
import LogoDescriptionSection from '@/components/about/LogoDescriptionSection';
import ValuesSection from '@/components/about/ValuesSection';
import StatsSection from '@/components/about/StatsSection';
import ProcessSection from '@/components/about/ProcessSection';

const About = () => {
  return (
    <>
      <Helmet>
        <title>Notre Histoire & Philosophie Ikigai | Events by Chabrole</title>
        <meta name="description" content="Découvrez l'histoire de Chabrole, event planner passionnée, et notre philosophie Ikigai. Une approche unique de l'événementiel privé (fête, EVJF) basée sur l'authenticité et l'émotion à Paris, Lyon, Genève." />
      </Helmet>

      <AboutHero />
      <StorySection />
      <IkigaiSection />
      <LogoDescriptionSection />
      <ValuesSection />
      <StatsSection />
      <ProcessSection />

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-rose-50 to-purple-50 pattern-overlay text-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Prête à créer ensemble votre célébration de rêve ?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Chaque histoire est unique, comme chaque célébration que nous créons. 
              Rencontrons-nous pour donner vie à vos émotions les plus précieuses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">
                <Heart className="w-5 h-5 mr-2" />
                Réserver mon rendez-vous gratuit
              </Link>
              <Link to="/portfolio" className="btn-secondary">
                Découvrir nos réalisations
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;