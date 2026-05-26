"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  User,
  Tag,
  ChevronRight,
  ArrowLeft,
  ChevronLeft,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import CTABanner from "@/components/CTABanner";
import { BLOG_POSTS } from "@/lib/data";

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = BLOG_POSTS.find((p) => p.slug === (params as any).slug);
  if (!post) return notFound();

  return (
    <>
      {/* Page Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="container-wide px-6 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3 h-3" />
                <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
                <ChevronRight className="w-3 h-3" />
                <span className="text-amber-300 line-clamp-1">{post.title}</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white/10 backdrop-blur-sm text-amber-300 text-xs font-medium rounded-full border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                {post.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Blog Content */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent transition-colors mb-8"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </ScrollReveal>

            <ScrollReveal>
              <article className="prose prose-lg max-w-none">
                <div className="whitespace-pre-line text-muted leading-relaxed space-y-4">
                  {post.content.split("\n\n").map((paragraph, i) => {
                    if (paragraph.startsWith("## ")) {
                      return (
                        <h2 key={i} className="text-2xl font-bold text-foreground mt-8 mb-4">
                          {paragraph.replace("## ", "")}
                        </h2>
                      );
                    }
                    if (paragraph.startsWith("**")) {
                      return (
                        <p key={i} className="font-semibold text-foreground">
                          {paragraph.replace(/\*\*/g, "")}
                        </p>
                      );
                    }
                    return (
                      <p key={i}>{paragraph}</p>
                    );
                  })}
                </div>
              </article>
            </ScrollReveal>

            {/* Share/Tags */}
            <ScrollReveal>
              <div className="mt-10 pt-6 border-t border-border">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag className="w-4 h-4 text-muted" />
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-surface border border-border text-muted text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Related Posts */}
            <ScrollReveal delay={100}>
              <div className="mt-12">
                <h3 className="text-xl font-bold text-foreground mb-6">
                  Related Articles
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {BLOG_POSTS.filter((p) => p.slug !== post.slug)
                    .slice(0, 2)
                    .map((related) => (
                      <Link
                        key={related.slug}
                        href={`/blog/${related.slug}`}
                        className="block bg-card border border-border rounded-xl p-5 card-hover"
                      >
                        <div className="flex flex-wrap gap-2 mb-2">
                          {related.tags.slice(0, 1).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 bg-accent/10 text-accent text-xs font-medium rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h4 className="font-semibold text-foreground mb-1 line-clamp-2">
                          {related.title}
                        </h4>
                        <p className="text-xs text-muted">{related.date}</p>
                      </Link>
                    ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
