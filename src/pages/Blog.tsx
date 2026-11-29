import React, { useState } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SectionHeading } from '../components/common/SectionHeading';
import { blogPostsData, BlogPost } from '../data/blog';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { CTASection } from '../components/common/CTASection';
import { Clock, User, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Orthodontics', 'Patient Care', 'Preventative Health', 'Dental Anatomy'];

  const filteredPosts = blogPostsData.filter((post) => {
    if (selectedCategory === 'all') return true;
    return post.category === selectedCategory;
  });

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Clinical Journal & Insights' }]} />

        {/* Hero Header */}
        <div className="py-12 sm:py-16 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wide-editorial font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span>The Didsbury Dental Journal</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-ink-950 font-normal tracking-tight leading-[1.05]">
            Clinical Insights &amp; <span className="italic">Oral Health Wisdom</span>
          </h1>

          <div className="w-32 mx-auto my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          <p className="mt-6 text-lg sm:text-xl text-ink-600 font-sans font-light leading-relaxed max-w-2xl mx-auto">
            Thoughtful articles authored by our surgeons covering modern orthodontics, enamel preservation, preventative habits, and dental wellness.
          </p>
        </div>

        {/* Category Pills */}
        <div className="my-8 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-sans whitespace-nowrap transition-all uppercase tracking-wider ${
                selectedCategory === cat
                  ? 'bg-ink-950 text-white font-medium shadow-sm'
                  : 'bg-paper-200 text-ink-800 hover:bg-paper-300 border border-paper-300'
              }`}
            >
              {cat === 'all' ? 'All Articles' : cat}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="my-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="p-7 rounded-3xl bg-paper-100 border border-paper-300 hover:border-electric transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md hover:-translate-y-1"
            >
              <div>
                <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-paper-200 mb-6 relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-paper-100/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono uppercase text-ink-800 border border-paper-300">
                    {post.category}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-ink-600 mb-2">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-electric" />
                    <span>{post.author}</span>
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-ink-400" />
                    <span>{post.readTime}</span>
                  </span>
                  <span>&bull;</span>
                  <span>{post.date}</span>
                </div>

                <h3 className="font-serif text-2xl text-ink-950 font-normal group-hover:text-electric transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-ink-600 font-sans font-light leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-paper-200 flex items-center justify-between">
                <a
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-sans font-medium uppercase tracking-wider text-ink-950 group-hover:text-electric transition-colors"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <span className="text-[11px] font-mono text-ink-400">DDP // Journal</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CTASection />
    </div>
  );
};
