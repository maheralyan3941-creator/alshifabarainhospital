import React, { useState } from 'react';
import { BLOGS } from '../data/doctorsData';
import { BlogPost } from '../types';
import { X, ArrowRight, BookOpen, Clock, Share2, Check } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="blog" className="bg-black text-white py-10 md:py-14 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading — English only */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
            Mental Health <span className="text-yellow-400">Blog</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm">
            Evidence-based articles on anxiety, depression, sleep health, and parenting.
          </p>
        </div>

        {/* 3 CARDS GRID — English only */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BLOGS.map((post) => {
            const summary = post.fullArticleEnglish.split('\n\n')[0];
            return (
              <div
                key={post.id}
                className="bg-neutral-900/80 rounded-xl overflow-hidden shadow-md flex flex-col justify-between border border-neutral-800/70"
              >
                <div>
                  <div className="relative overflow-hidden w-full h-48 sm:h-52 bg-neutral-950 block">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover block"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.dataset.tried) {
                          target.dataset.tried = 'true';
                          target.src = post.image.startsWith('/') ? post.image.slice(1) : '/' + post.image;
                        }
                      }}
                    />
                    <div className="absolute top-2.5 left-2.5 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded text-[11px] text-yellow-400 font-semibold flex items-center gap-1 z-10">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <h3 className="text-white font-bold text-sm sm:text-base mb-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-gray-300 text-xs line-clamp-3 leading-relaxed">
                      {summary}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button
                    onClick={() => setSelectedArticle(post)}
                    className="w-full bg-neutral-800 hover:bg-yellow-500 text-yellow-400 hover:text-black font-bold text-xs py-2.5 px-3 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* ARTICLE MODAL — English only */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
          <div className="bg-neutral-950 border-2 border-yellow-500/50 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl my-8">
            
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 bg-neutral-900 hover:bg-yellow-500 hover:text-black text-yellow-400 p-2 rounded-full border border-yellow-500/40 transition-all cursor-pointer z-10"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative rounded-xl overflow-hidden aspect-[16/9] mb-6 border border-yellow-500/30">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-yellow-500/40 text-xs text-yellow-400 font-bold flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                {selectedArticle.author}
              </div>
            </div>

            <h2 className="text-xl sm:text-3xl font-black text-yellow-400 mb-4 border-b border-yellow-500/20 pb-3">
              {selectedArticle.title}
            </h2>

            <div className="bg-neutral-900/80 p-4 sm:p-6 rounded-xl border border-gray-800 mb-6 text-xs sm:text-sm text-gray-200 leading-relaxed whitespace-pre-line">
              {selectedArticle.fullArticleEnglish}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-yellow-500/20">
              <button
                onClick={handleShare}
                className="bg-neutral-900 hover:bg-neutral-800 text-yellow-400 border border-yellow-500/30 font-bold text-xs py-2.5 px-4 rounded-lg flex items-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Share2 className="w-4 h-4" />}
                {copied ? 'Link Copied!' : 'Share Article'}
              </button>

              <button
                onClick={() => setSelectedArticle(null)}
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-extrabold text-xs sm:text-sm py-2.5 px-6 rounded-lg transition-colors cursor-pointer"
              >
                Close Article
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
