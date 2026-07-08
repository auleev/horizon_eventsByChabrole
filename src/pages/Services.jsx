import React from 'react';
import {Helmet} from 'react-helmet';
import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
import {Heart, Star, Sparkles, Users, Calendar, ArrowRight, Check} from 'lucide-react';
import {useToast} from '@/components/ui/use-toast';

const Services = () => {
    const {
        toast
    } = useToast();
    const handleCTAClick = () => {
        toast({
            title: "🚧 Cette fonctionnalité n'est pas encore implémentée",
            description: "Mais ne vous inquiétez pas ! Vous pouvez la demander dans votre prochaine requête ! 🚀"
        });
    };
    const services = [ {
        title: "Événements Ikigai : L’Excellence au Service de Vos Rencontres Professionnelles",
        subtitle: "Créer des expériences qui inspirent, fédèrent et laissent une empreinte",
        description: "Nous imaginons et orchestrons des conférences, congrès, team buildings et expositions d’exception, portés par la philosophie Ikigai. Chaque projet est une création sur mesure, pensée pour refléter l’ADN de votre organisation et offrir une expérience mémorable à vos participants. Contenu inspirant, mise en scène élégante, logistique irréprochable : nous transformons vos rencontres professionnelles en catalyseurs d’engagement, d’innovation et de sens, au service de vos ambitions.",
        icon: <Sparkles className="w-12 h-12"/>,
        color: "from-fuchsia-500 to-rose-600",
        price: "Sur devis",
        features: [
            "Design stratégique de l’événement (format, objectifs, storytelling)",
            "Sélection et privatisation de lieux d’exception",
            "Scénographie premium et expérience sensorielle immersive",
            "Coordination complète des prestataires techniques et artistiques",
            "Gestion des intervenants, du programme et de la mise en scène",
            "Accueil VIP et accompagnement personnalisé des participants"
        ],
        benefits: [
            "Un événement unique, conçu comme une véritable expérience de marque",
            "Un engagement renforcé de vos équipes et partenaires",
            "Un accompagnement sur-mesure qui vous libère de toute contrainte"
        ]
    }, {
        title: "Soirées et Réceptions Professionnelles",
        subtitle: "Cocktails – Repas d’affaires – Réceptions de prestige",
        description: "Offrez à vos équipes et partenaires un moment qui sort de l’ordinaire.Qu’il s’agisse d’un cocktail convivial, d’une célébration interne ou d’un dîner de prestige, nous créons pour vous une expérience sur mesure, élégante et parfaitement alignée avec votre image de marque et vos objectifs.",
        icon: <Heart className="w-12 h-12"/>,
        color: "from-purple-400 to-indigo-500",
        price: "À partir de 600€",
        features: ["Un lieu qui fait la différence : espace brut ou cadre d’exception, nous trouvons l’endroit idéal.", "Une coordination sans faille : traiteur, mobilier, scénographie et service, tout est harmonisé.", "Un programme pensé pour marquer les esprits : discours, animations et moments forts parfaitement orchestrés.", "Une logistique d’accueil fluide : badges, vestiaire, orientation… vos invités se sentent attendus.", "Une présence discrète mais efficace le jour J : nous veillons à ce que tout se déroule sans accroc."],
        benefits: ["Renforcer l’esprit d’équipe et fédérer vos collaborateurs autour d’un moment unique.", "Valoriser vos invités avec une ambiance qui reflète votre image et votre niveau d’exigence.", "Gagner du temps et de la sérénité en nous confiant l’organisation de A à Z."]
    }, {
        title: "Lancement de Produit",
        subtitle: "Racontez une histoire, pas seulement un produit",
        description: "Un lancement réussi ne se limite pas à présenter un produit : il doit raconter une histoire et susciter l’émotion.Nous concevons des événements sur mesure qui mettent en scène votre univers de marque, créent la surprise et marquent durablement les esprits. Chaque détail est pensé pour engager vos invités et transformer votre lancement en un véritable moment d’adhésion.",
        icon: <Heart className="w-12 h-12"/>,
        color: "from-purple-400 to-indigo-500",
        price: "À partir de 800€",
        features: ["Conseil stratégique : définition du storytelling et de la narration événementielle.", "Scénographie créative : valorisation du produit, immersion dans l’univers de marque, mise en scène percutante.", "Création d’un déroulé immersif : révélations, interactions et expériences mémorables.", "Coordination complète : gestion de l’équipe projet, partenaires presse et influenceurs.", "Accompagnement global : avant (invitations, teasing) et après l’événement (captation, diffusion et valorisation post-event)."],
        benefits: ["Un lancement qui inspire et engage en racontant une véritable histoire.", "Un effet “waouh” maîtrisé qui capte l’attention et suscite la curiosité.", "Une expérience différenciante qui renforce votre positionnement et votre image."]
    }, {
        title: "Éclats d'Émotion",
        subtitle: "Mariages & Soirées Privées",
        description: "Offrez-vous un moment unique et intimiste, où chaque détail reflète votre histoire et votre personnalité, pour un souvenir gravé à jamais.",
        icon: <Heart className="w-12 h-12"/>,
        color: "from-amber-400 to-rose-500",
        price: "Sur devis",
        features: ["Scénographie sur mesure", "Coordination traiteur & animations", "Décoration personnalisée", "Gestion des prestataires", "Planification du déroulé", "Supervision le jour J"],
        benefits: ["Vivre un moment à votre image", "Profiter de vos invités en toute sérénité", "Créer des souvenirs mémorables et élégants"]
    }, {
        title: "L'Art de Recevoir",
        subtitle: "Chef à domicile & Dîners privés",
        description: "Transformez votre maison en table d'exception avec un chef qui sublime vos envies culinaires et offre à vos invités une expérience unique, digne d’un grand restaurant.",
        icon: <Users className="w-12 h-12"/>,
        color: "from-emerald-400 to-teal-500",
        price: "À partir de 200€",
        features: [
            "Chef à domicile et menu sur mesure",
            "Sélection de vins et accords mets-vins",
            "Dressage et art de la table élégants",
            "Service attentif et discret",
            "Ambiance personnalisée (musique, décoration)",
            "Option showcooking ou atelier culinaire"
        ],
        benefits: [
            "Offrir à vos invités une expérience gastronomique exclusive",
            "Profiter pleinement de votre soirée sans stress",
            "Créer des moments de convivialité autour de la gastronomie"
        ]
    }];
    return <>
        <Helmet>
            <title>Services Événementiel (EVJF, Fête, Chef à domicile) | Events by Chabrole</title>
            <meta name="description"
                  content="Créateur d’événements professionnels sur-mesure : conférences, team building, lancements de produit et soirées d’entreprise. Paris, Lyon, Genève, Lausanne et Bretagne."/>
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
                        Nos <span className="text-gradient">Solutions Évenementielles</span>
                    </h1>
                    <p className="text-lg text-gray-600 mb-8">Chaque prestation est pensée comme une expérience
                        émotionnelle unique, conçue pour donner du sens à vos célébrations et créer des souvenirs
                        impérissables.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
                            <Heart className="w-5 h-5 text-rose-500 mr-2"/>
                            <span className="text-gray-700">Accompagnement de A à Z</span>
                        </div>
                        <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
                            <Sparkles className="w-5 h-5 text-purple-500 mr-2"/>
                            <span className="text-gray-700">Projets sur mesure</span>
                        </div>
                        <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
                            <Star className="w-5 h-5 text-pink-500 mr-2"/>
                            <span className="text-gray-700">Philosophie Ikigai</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding">
            <div className="container mx-auto px-4">
                <div className="space-y-16">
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
                    }}
                                                                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                        {/* Content */}
                        <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                            <div
                                className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                                {React.cloneElement(service.icon, {
                                    className: "w-12 h-12 text-white"
                                })}
                            </div>

                            <h2 className="font-serif text-3xl font-bold text-gray-800 mb-3">
                                {service.title}
                            </h2>
                            <p className="text-lg text-gray-500 mb-4">{service.subtitle}</p>
                            <p className="text-gray-600 mb-6">{service.description}</p>

                            <div className="mb-6">
                                <h3 className="font-semibold text-gray-800 mb-3">Ce qui est inclus :</h3>
                                <ul className="space-y-2">
                                    {service.features.map((feature, idx) => <li key={idx} className="flex items-center">
                                        <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0"/>
                                        <span className="text-gray-600">{feature}</span>
                                    </li>)}
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h3 className="font-semibold text-gray-800 mb-3">Bénéfices émotionnels :</h3>
                                <ul className="space-y-2">
                                    {service.benefits.map((benefit, idx) => <li key={idx} className="flex items-center">
                                        <Heart className="w-4 h-4 text-rose-500 mr-3 flex-shrink-0"/>
                                        <span className="text-gray-600 italic">{benefit}</span>
                                    </li>)}
                                </ul>
                            </div>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                <div className="bg-gray-100 rounded-lg px-4 py-2">
                                    <span className="text-sm text-gray-500">Tarif indicatif</span>
                                    <p className="font-semibold text-gray-800">{service.price}</p>
                                    <span className="text-xs text-gray-500">Projet sur mesure</span>
                                </div>
                                <button onClick={handleCTAClick} className="btn-primary">
                                    Demander un devis pour cette offre
                                    <ArrowRight className="w-4 h-4 ml-2"/>
                                </button>
                            </div>
                        </div>

                        {/* Image */}
                        <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                            <div className="relative">
                                <img className="rounded-3xl shadow-2xl w-full hover-lift"
                                     alt={`${service.subtitle} organisé par Events by Chabrole`}
                                     src="https://horizons-cdn.hostinger.com/028cab25-0f7b-4dd4-b69c-e34d1218cb84/489319796_18133622980407168_6298437465332068751_n.-tTxju.jpg"/>

                                {/* Floating price tag */}
                                <div
                                    className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg">
                                    <Calendar className="w-6 h-6 text-purple-500"/>
                                </div>
                            </div>
                        </div>
                    </motion.div>)}
                </div>
            </div>
        </section>

        {/* Process Section */}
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
                        Notre <span className="text-gradient">Accompagnement</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Un processus en 5 étapes pour transformer vos rêves en réalité,
                        avec un accompagnement personnalisé de A à Z.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    {[{
                        step: "1",
                        title: "Rendez-vous découverte",
                        desc: "Échange gratuit pour comprendre vos envies"
                    }, {
                        step: "2",
                        title: "Conception sur mesure",
                        desc: "Création de votre projet personnalisé"
                    }, {
                        step: "3",
                        title: "Validation & ajustements",
                        desc: "Affinement jusqu'à la perfection"
                    }, {
                        step: "4",
                        title: "Coordination complète",
                        desc: "Gestion de tous les prestataires"
                    }, {
                        step: "5",
                        title: "Jour J serein",
                        desc: "Profitez, nous nous occupons de tout"
                    }].map((item, index) => <motion.div key={index} initial={{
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
                    }} className="text-center">
                        <div
                            className="w-16 h-16 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                            {item.step}
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                    </motion.div>)}
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section
            className="section-padding bg-gradient-to-r from-rose-400 via-purple-400 to-indigo-400 text-white text-center">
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
                    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                        Prête à donner vie à votre célébration ?
                    </h2>
                    <p className="text-lg mb-8 opacity-90">
                        Chaque projet est unique, comme vous. Commençons par un échange gratuit
                        pour comprendre vos envies et créer ensemble votre événement de rêve.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact"
                              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
                            <Heart className="w-5 h-5 mr-2"/>
                            Réserver mon rendez-vous gratuit
                        </Link>
                        <Link to="/portfolio"
                              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-colors inline-flex items-center justify-center">
                            Voir nos réalisations
                            <ArrowRight className="w-4 h-4 ml-2"/>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    </>;
};
export default Services;