import React from 'react';
import {motion} from 'framer-motion';

const ProcessSection = () => {
    const processSteps = [
        {
            "step": "01",
            "title": "Rendez-vous stratégique",
            "description": "Un échange stratégique et sans engagement pour comprendre vos objectifs, votre culture d’entreprise et vos besoins. C’est à ce moment que nous identifions les leviers pour créer un événement à forte valeur ajoutée."
        },
        {
            "step": "02",
            "title": "Conception sur mesure",
            "description": "Nous élaborons un concept événementiel unique et aligné avec votre image de marque, en détaillant l’ambiance, la scénographie, le programme et l’expérience des participants."
        },
        {
            "step": "03",
            "title": "Validation & optimisation",
            "description": "Chaque élément est affiné en collaboration avec vos équipes afin d’assurer une parfaite adéquation avec vos objectifs, votre image et votre budget."
        },
        {
            "step": "04",
            "title": "Coordination opérationnelle",
            "description": "Nous prenons en charge l’ensemble des prestataires, le planning opérationnel et le suivi rigoureux de chaque étape pour garantir une exécution fluide et sans imprévu."
        },
        {
            "step": "05",
            "title": "Jour J maîtrisé",
            "description": "Vous vous concentrez sur vos invités et vos interventions pendant que nous supervisons discrètement tous les aspects de l’événement, assurant fluidité, élégance et impact."
        }
    ];

    return (
        <section className="section-padding">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 0.8}}
                    viewport={{once: true}}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                        Notre <span className="text-gradient">Processus</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Un accompagnement personnalisé en 5 étapes pour transformer vos rêves
                        en réalité, avec la sérénité d'un service complet.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {processSteps.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{opacity: 0, x: index % 2 === 0 ? -50 : 50}}
                            whileInView={{opacity: 1, x: 0}}
                            transition={{duration: 0.8, delay: index * 0.1}}
                            viewport={{once: true}}
                            className={`flex items-center gap-8 mb-12 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
                        >
                            <div className="flex-shrink-0">
                                <div
                                    className="w-20 h-20 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                    {item.step}
                                </div>
                            </div>
                            <div className="card-elegant flex-1">
                                <h3 className="font-serif text-xl font-semibold mb-3">{item.title}</h3>
                                <p className="text-gray-600">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;