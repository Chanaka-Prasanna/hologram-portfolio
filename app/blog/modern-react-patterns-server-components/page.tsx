import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ReactPatternsPost() {
  return (
    <main className="min-h-dvh">
      <Header />

      <article className="container mx-auto px-6 sm:px-8 pt-28 pb-20 max-w-4xl">
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-neon-cyan hover:text-cyan-300 transition-colors focus-outline mb-6"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>

          <div className="flex items-center gap-4 text-sm text-white/60 mb-4">
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              Jan 10, 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              12 min read
            </span>
            <button className="flex items-center gap-1 hover:text-neon-cyan transition-colors focus-outline">
              <Share2 size={14} />
              Share
            </button>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Modern React Patterns: Server Components and Concurrent Features
          </h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {["React", "Next.js", "Server Components", "Performance"].map(
              (tag) => (
                <span
                  key={tag}
                  className="text-sm px-3 py-1 rounded-md bg-white/5 border border-white/15"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        <div className="relative aspect-video mb-12 rounded-xl overflow-hidden">
          <Image
            src="/images/blog2.svg"
            alt="Modern React Patterns"
            fill
            className="object-cover"
          />
        </div>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            React 18 and Next.js 13+ have introduced revolutionary patterns that
            fundamentally change how we build web applications. Let's explore
            these game-changing features and how to implement them effectively.
          </p>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Server Components: A Paradigm Shift
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            React Server Components represent one of the most significant
            advances in React's history. They enable us to render components on
            the server, reducing bundle sizes and improving performance.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Server Component (runs on server)
async function ProductList() {
  const products = await fetch('/api/products').then(r => r.json());
  
  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

// Client Component (runs in browser)
'use client';
function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  
  return (
    <div onClick={() => setLiked(!liked)}>
      {product.name} {liked ? '❤️' : '🤍'}
    </div>
  );
}`}
            </pre>
          </div>

          <h3 className="text-xl font-semibold mb-3">
            Benefits of Server Components
          </h3>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                Performance
              </h4>
              <ul className="text-sm text-white/80 space-y-1">
                <li>• Reduced JavaScript bundle size</li>
                <li>• Faster initial page loads</li>
                <li>• Better Core Web Vitals scores</li>
              </ul>
            </div>

            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                Developer Experience
              </h4>
              <ul className="text-sm text-white/80 space-y-1">
                <li>• Direct database access in components</li>
                <li>• Automatic code splitting</li>
                <li>• Better SEO and static optimization</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Concurrent Features in Action
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            React 18's concurrent features enable better user experiences
            through features like Suspense, useTransition, and useDeferredValue.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            useTransition for Better UX
          </h3>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`'use client';
import { useState, useTransition } from 'react';

function SearchResults() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleSearch = (value) => {
    setQuery(value);
    
    // Mark this as a low-priority update
    startTransition(() => {
      setResults(performExpensiveSearch(value));
    });
  };

  return (
    <div>
      <input
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search..."
      />
      
      {isPending && <div>Searching...</div>}
      
      <SearchResultsList results={results} />
    </div>
  );
}`}
            </pre>
          </div>

          <h3 className="text-xl font-semibold mb-3">
            Streaming with Suspense
          </h3>

          <p className="text-white/80 mb-4 leading-relaxed">
            Suspense enables progressive loading, allowing parts of your page to
            render while others are still loading.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`import { Suspense } from 'react';

function Dashboard() {
  return (
    <div>
      <Header />
      
      <Suspense fallback={<UserProfileSkeleton />}>
        <UserProfile />
      </Suspense>
      
      <Suspense fallback={<ActivityFeedSkeleton />}>
        <ActivityFeed />
      </Suspense>
      
      <Suspense fallback={<RecommendationsSkeleton />}>
        <Recommendations />
      </Suspense>
    </div>
  );
}`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            App Router Best Practices
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            The Next.js App Router introduces new patterns for building
            applications. Here are the key principles I follow in production
            applications:
          </p>

          <div className="glass holo-border rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-3 text-violet-300">
              File Structure Conventions
            </h3>
            <div className="bg-black/40 rounded-lg p-4 border border-white/10">
              <pre className="text-sm text-cyan-300">
                {`app/
├── layout.tsx          # Root layout
├── page.tsx           # Home page
├── globals.css        # Global styles
├── dashboard/
│   ├── layout.tsx     # Dashboard layout
│   ├── page.tsx       # Dashboard page
│   └── analytics/
│       └── page.tsx   # Analytics page
└── api/
    └── users/
        └── route.ts   # API route`}
              </pre>
            </div>
          </div>

          <h3 className="text-xl font-semibold mb-3">Data Fetching Patterns</h3>

          <div className="space-y-4 mb-8">
            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Server-Side Data Fetching
              </h4>
              <p className="text-sm text-white/75 mb-3">
                Fetch data directly in Server Components for better performance
                and SEO.
              </p>
              <div className="bg-black/40 rounded-lg p-3 border border-white/10">
                <pre className="text-xs text-cyan-300">
                  {`async function Posts() {
  const posts = await fetch('https://api.example.com/posts', {
    cache: 'force-cache' // or 'no-store' for real-time data
  }).then(r => r.json());

  return <PostList posts={posts} />;
}`}
                </pre>
              </div>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Client-Side Updates
              </h4>
              <p className="text-sm text-white/75 mb-3">
                Use React Query or SWR for client-side data fetching and
                caching.
              </p>
              <div className="bg-black/40 rounded-lg p-3 border border-white/10">
                <pre className="text-xs text-cyan-300">
                  {`'use client';
import { useQuery } from '@tanstack/react-query';

function LiveData() {
  const { data, isLoading } = useQuery({
    queryKey: ['live-data'],
    queryFn: fetchLiveData,
    refetchInterval: 1000
  });

  if (isLoading) return <Skeleton />;
  return <DataVisualization data={data} />;
}`}
                </pre>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Performance Optimization Techniques
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Modern React applications require sophisticated optimization
            strategies. Here are proven techniques I use in production:
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                Code Splitting
              </h4>
              <div className="bg-black/40 rounded-lg p-3 border border-white/10 mb-3">
                <pre className="text-xs text-cyan-300">
                  {`import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('./Chart'), {
  loading: () => <ChartSkeleton />,
  ssr: false
});`}
                </pre>
              </div>
              <p className="text-sm text-white/75">
                Load components only when needed to reduce initial bundle size.
              </p>
            </div>

            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                Image Optimization
              </h4>
              <div className="bg-black/40 rounded-lg p-3 border border-white/10 mb-3">
                <pre className="text-xs text-cyan-300">
                  {`import Image from 'next/image';

<Image
  src="/hero.jpg"
  alt="Hero"
  width={800}
  height={600}
  priority
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>`}
                </pre>
              </div>
              <p className="text-sm text-white/75">
                Automatic optimization with WebP conversion and lazy loading.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Migration Strategies
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Migrating existing applications to modern React patterns requires a
            thoughtful approach. Here's how I approach migrations:
          </p>

          <div className="space-y-4 mb-8">
            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                1. Gradual Migration
              </h4>
              <p className="text-sm text-white/75">
                Start with new features and gradually migrate existing
                components. Use the App Router alongside Pages Router during
                transition.
              </p>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                2. Component Audit
              </h4>
              <p className="text-sm text-white/75">
                Identify which components can become Server Components and which
                need to remain Client Components.
              </p>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                3. Performance Monitoring
              </h4>
              <p className="text-sm text-white/75">
                Monitor Core Web Vitals and user experience metrics throughout
                the migration process.
              </p>
            </div>
          </div>

          <div className="glass holo-border rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-3 text-violet-300">
              Key Takeaways
            </h3>
            <ul className="space-y-2 text-white/80">
              <li>
                • Server Components reduce bundle sizes and improve performance
              </li>
              <li>• Concurrent features enable better user experiences</li>
              <li>• App Router provides a more intuitive development model</li>
              <li>• Migration should be gradual and well-monitored</li>
            </ul>
          </div>

          <p className="text-white/80 leading-relaxed">
            The future of React is incredibly exciting. These modern patterns
            enable us to build faster, more efficient applications while
            maintaining excellent developer experience. The key is to start
            experimenting with these features in new projects and gradually
            adopt them in existing applications.
          </p>
        </div>

        <div className="border-t border-white/10 pt-8 mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-neon-cyan hover:text-cyan-300 transition-colors focus-outline"
            >
              <ArrowLeft size={16} />
              Back to all posts
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-cyan-500/20 border border-cyan-400/40 hover:shadow-glow focus-outline text-sm"
            >
              Discuss this post
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
