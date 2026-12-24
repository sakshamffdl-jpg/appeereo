import React from 'react';
import { Instagram, ArrowUpRight, Heart } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../data/siteData.ts';
import { SITE_CONFIG } from '../config/siteConfig.ts';

export const InstagramSection: React.FC = () => {
  const instagram = SITE_CONFIG.socialLinks.find((s) => s.name === 'Instagram');
  const instagramUrl = instagram?.url || 'https://www.instagram.com/appeereo/?hl=en';
  const instagramHandle = instagram?.handle || '@appeereo';

  return (
    <section id="instagram" className="py-14 sm:py-20 lg:py-24 bg-white relative scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-[1180px]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-[#DD2A7B] text-xs font-bold tracking-[2px] uppercase mb-3">
              <Instagram className="w-4 h-4" />
              <span>Instagram Feed · {instagramHandle}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-[#10151D] leading-[1.08] tracking-tight">
              Follow Our <span className="text-[#0870D5]">Creative Journey</span>
            </h2>
            <p className="text-[#687383] text-sm sm:text-base mt-3 max-w-xl">
              Explore our latest branding showcases, marketing tips, campaign visuals, and behind-the-scenes studio work.
            </p>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white text-xs sm:text-sm font-bold shadow-lg shadow-[#DD2A7B]/25 hover:-translate-y-0.5 hover:opacity-95 transition-all whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {instagramHandle} on Instagram</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* 6 Instagram-Style Posts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.postUrl || instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden bg-[#10151D] border border-[rgba(16,21,29,0.1)] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 aspect-square flex flex-col justify-end"
            >
              <img
                src={post.image}
                alt={post.alt}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Persistent Subtle Bottom Gradient + Hover Detail Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#10151D]/90 via-[#10151D]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              {/* Top Category & Instagram Icon */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/55 backdrop-blur-md text-white border border-white/15">
                  {post.category}
                </span>
                <span className="w-7 h-7 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/15 group-hover:bg-[#DD2A7B] transition-colors">
                  <Instagram className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Post Caption Content */}
              <div className="relative z-10 p-3.5 sm:p-5 space-y-1.5 text-white">
                <h3 className="text-sm sm:text-base font-bold font-['Space_Grotesk'] leading-snug group-hover:text-[#82C1FF] transition-colors">
                  {post.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-white/80 line-clamp-2 leading-relaxed">
                  {post.caption}
                </p>
                <div className="pt-1 flex items-center justify-between text-[10px] font-semibold text-white/70">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3 h-3 text-[#DD2A7B] fill-[#DD2A7B]" />
                    {post.likes}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[#82C1FF]">
                    View Post <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
