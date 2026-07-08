import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '@/data/blogPosts';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

const Blog = () => {
  return (
    <>
      <Helmet>
        <title>Blog Événementiel : Conseils pour Fête, EVJF | Events by Chabrole</title>
        <meta name="description" content="Découvrez nos conseils, astuces et inspirations pour organiser des événements inoubliables (fête, EVJF, chef à domicile) à Paris, Lyon, Genève. Le blog d'Events by Chabrole, votre event planner passionnée." />
      </Helmet>

      <section className="pt-32 pb-16 bg-gradient-to-br from-rose-50 via-purple-50 to-green-50 pattern-overlay">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Le Journal de <span className="text-gradient">Chabrole</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Ici, nous partageons notre passion, nos conseils et nos inspirations pour vous aider à créer des célébrations qui ont une âme.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={`/blog/${post.slug}`} className="card-elegant group block h-full">
                  <div className="overflow-hidden rounded-2xl mb-6">
                    <img  
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" 
                      alt={`Image de l'article ${post.title}`}
                     src="https://images.unsplash.com/photo-1578470155518-c5697b07e280" />
                  </div>
                  
                  <div className="flex flex-col h-full">
                    <div className="mb-4">
                      <span className="text-sm font-medium text-rose-500">{post.category}</span>
                    </div>
                    
                    <h2 className="font-serif text-2xl font-bold text-gray-800 mb-4 flex-grow">
                      {post.title}
                    </h2>
                    
                    <p className="text-gray-600 mb-6">{post.excerpt}</p>
                    
                    <div className="mt-auto">
                      <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{new Date(post.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-2" />
                          <span>{post.author}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {post.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full flex items-center">
                              <Tag className="w-3 h-3 mr-1" /> {tag}
                            </span>
                          ))}
                        </div>
                        <div className="text-rose-500 font-semibold flex items-center group-hover:text-rose-600 transition-colors">
                          Lire la suite <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;