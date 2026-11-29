import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { blogPostsData, BlogPost as BlogPostType } from '../data/blog';
import { BlueSquiggle } from '../components/common/BlueSquiggle';
import { CTASection } from '../components/common/CTASection';
import { User, Clock, ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { Button } from '../components/common/Button';

interface BlogPostProps {
  slug?: string;
}

export const BlogPost: React.FC<BlogPostProps> = ({ slug = 'can-braces-fix-an-overbite' }) => {
  const post =
    blogPostsData.find((p) => p.slug === slug || p.id === slug) || blogPostsData[0];

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Journal', href: '/blog' },
            { label: post.title },
          ]}
        />

        {/* Article Header */}
        <div className="py-8 sm:py-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-paper-200 border border-paper-300 text-ink-800 text-xs uppercase tracking-wide-editorial font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
            <span>{post.category}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-ink-950 font-normal tracking-tight leading-[1.08]">
            {post.title}
          </h1>

          <div className="w-24 my-3 text-electric">
            <BlueSquiggle variant="underline" />
          </div>

          {/* Author Metadata */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-ink-600 pb-6 border-b border-paper-300">
            <span className="flex items-center gap-1.5 font-medium text-ink-950">
              <User className="w-4 h-4 text-electric" />
              <span>{post.author}</span>
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-ink-400" />
              <span>{post.readTime}</span>
            </span>
            <span>&bull;</span>
            <span>Published {post.date}</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden aspect-[16/9] bg-paper-200 border border-paper-300 mb-10 shadow-md">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body Content */}
        <div className="prose prose-lg max-w-none space-y-6 text-ink-800 font-sans text-base sm:text-lg font-light leading-relaxed">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Back and Related Actions */}
        <div className="mt-14 pt-8 border-t border-paper-300 flex items-center justify-between">
          <Button
            href="/blog"
            variant="outline"
            size="sm"
            icon={<ArrowLeft className="w-4 h-4" />}
            iconPosition="left"
          >
            Back to All Articles
          </Button>

          <Button
            href="/contact"
            variant="primary"
            size="sm"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Consult Our Clinicians
          </Button>
        </div>
      </div>

      <CTASection />
    </div>
  );
};
