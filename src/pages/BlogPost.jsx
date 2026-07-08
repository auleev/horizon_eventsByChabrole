import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '@/data/blogPosts';
import { Calendar, User, ArrowLeft, Tag, Share2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const BlogPost = () => {
  const { slug } = useParams();
  const { toast } = useToast();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return <Navigate to="/404" />;
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Lien copié !",
      description: "Le lien de l'article a été copié dans votre presse-papiers.",
    });
  };

  const relatedPosts = blogPosts.filter(p => p.slug !== slug).slice(0, 2);

  return (
    <>
      <Helmet>
        <title>{post.title} | Events by Chabrole</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <div className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-4xl mx-auto">
              <Link to="/blog" className="text-rose-500 font-semibold flex items-center mb-8 hover:underline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour au blog
              </Link>

              <div className="mb-6">
                <span className="text-sm font-medium text-rose-500">{post.category}</span>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                {post.title}
              </h1>

              <div className="flex items-center text-sm text-gray-500 mb-8 space-x-4">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{new Date(post.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  <span>{post.author}</span>
                </div>
              </div>

              <div className="prose max-w-none lg:prose-lg prose-h1:font-serif prose-h1:text-3xl prose-h2:font-serif prose-h2:text-2xl prose-a:text-rose-500 hover:prose-a:text-rose-600 prose-strong:font-semibold prose-ul:list-disc prose-ul:pl-6 prose-li:marker:text-rose-400"
                   dangerouslySetInnerHTML={{ __html: post.content.replace(/<img-replace/g, '<img').replace(/<\/img-replace>/g, '</img>') }}
              />

              <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex flex-wrap gap-2">
                  <span className="font-semibold mr-2">Tags:</span>
                  {post.tags.map(tag => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full flex items-center">
                      <Tag className="w-3 h-3 mr-1" /> {tag}
                    </span>
                  ))}
                </div>
                <button onClick={handleShare} className="flex items-center text-gray-600 hover:text-rose-500 transition-colors">
                  <Share2 className="w-4 h-4 mr-2" />
                  Partager cet article
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Posts */}
      <section className="section-padding bg-gradient-to-br from-purple-50 to-rose-50 pattern-overlay">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-gray-800 mb-12 text-center">
            Vous aimerez aussi...
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {relatedPosts.map((relatedPost) => (
              <Link key={relatedPost.slug} to={`/blog/${relatedPost.slug}`} className="card-elegant group block">
                <div className="mb-4">
                  <span className="text-sm font-medium text-rose-500">{relatedPost.category}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-gray-800 mb-4 group-hover:text-rose-500 transition-colors">
                  {relatedPost.title}
                </h3>
                <p className="text-gray-600 mb-6">{relatedPost.excerpt}</p>
                <div className="text-rose-500 font-semibold flex items-center group-hover:text-rose-600 transition-colors">
                  Lire la suite <ArrowLeft className="w-4 h-4 ml-2 transform rotate-180" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPost;