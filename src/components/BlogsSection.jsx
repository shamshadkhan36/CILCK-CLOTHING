import React, { useState } from 'react';
import { X } from 'lucide-react';
import { DEFAULT_SITE_CONFIG } from '../data/products';

export default function BlogsSection({ sectionData }) {
  const [activeBlog, setActiveBlog] = useState(null);
  const title = sectionData?.title || DEFAULT_SITE_CONFIG.blogsSection.title;
  const posts = sectionData?.posts?.length ? sectionData.posts : DEFAULT_SITE_CONFIG.blogsSection.posts;

  return (
    <section className="py-14 bg-white border-b border-neutral-200">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Heading */}
        <h2 className="text-center font-sans text-xl sm:text-2xl font-black text-neutral-900 uppercase tracking-wide mb-10">
          {title}
        </h2>

        {/* 3-Column Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {posts.map((blog) => (
            <article
              key={blog.id}
              onClick={() => setActiveBlog(blog)}
              className="group flex flex-col justify-between space-y-3 cursor-pointer"
            >
              <div className="space-y-3">
                {/* Blog Image */}
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Title */}
                <h3 className="font-bold text-sm sm:text-base text-neutral-900 group-hover:text-[#5c131d] transition-colors leading-snug">
                  {blog.title}
                </h3>

                {/* Author & Date */}
                <p className="text-xs text-neutral-400 font-normal">
                  {blog.author} &nbsp; {blog.date}
                </p>

                {/* Excerpt */}
                <p className="text-xs text-neutral-600 line-clamp-3 leading-relaxed">
                  {blog.excerpt}
                </p>
              </div>

              {/* View details link */}
              <div className="pt-1">
                <span className="text-xs text-neutral-700 font-medium group-hover:text-black group-hover:underline">
                  View details
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Blog Reader Modal */}
      {activeBlog && (
        <div
          onClick={() => setActiveBlog(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-neutral-200 max-h-[85vh] overflow-y-auto"
          >
            <div className="relative aspect-[16/9] bg-neutral-100">
              <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setActiveBlog(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <p className="text-xs text-neutral-400 font-mono">
                {activeBlog.author} • {activeBlog.date}
              </p>
              <h3 className="text-xl font-black text-neutral-900 leading-snug">
                {activeBlog.title}
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-line">
                {activeBlog.content || activeBlog.excerpt}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
