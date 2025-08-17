import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function NextJSOptimizationPost() {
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
              Dec 15, 2024
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              11 min read
            </span>
            <button className="flex items-center gap-1 hover:text-neon-cyan transition-colors focus-outline">
              <Share2 size={14} />
              Share
            </button>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Optimizing Next.js Performance with Advanced Techniques
          </h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {["Next.js", "Performance", "Optimization", "SSR"].map((tag) => (
              <span
                key={tag}
                className="text-sm px-3 py-1 rounded-md bg-white/5 border border-white/15"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="relative aspect-video mb-12 rounded-xl overflow-hidden">
          <Image
            src="/images/blog2.svg"
            alt="Next.js Performance Optimization"
            fill
            className="object-cover"
          />
        </div>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            Next.js provides excellent performance out of the box, but unlocking
            its full potential requires understanding advanced optimization
            techniques. Let's explore strategies that can dramatically improve
            your application's speed and user experience.
          </p>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Advanced Image Optimization
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Beyond basic image optimization, Next.js offers sophisticated
            techniques for handling images at scale.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Advanced image optimization with placeholder
import Image from 'next/image';

function OptimizedImage({ src, alt, priority = false }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={600}
      priority={priority}
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
      sizes="(max-width: 768px) 100vw, 50vw"
      style={{
        objectFit: 'cover',
      }}
      onLoadingComplete={(result) => {
        if (result.naturalWidth === 0) {
          // Handle broken image
        }
      }}
    />
  );
}

// Dynamic imports for heavy image processing
const ImageProcessor = dynamic(() => import('./ImageProcessor'), {
  ssr: false,
  loading: () => <div className="animate-pulse bg-gray-200 h-64" />
});`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Incremental Static Regeneration (ISR)
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            ISR combines the benefits of static generation with dynamic updates,
            perfect for content that changes occasionally.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// pages/blog/[slug].js
export async function getStaticProps({ params }) {
  const post = await fetchPost(params.slug);
  
  if (!post) {
    return { notFound: true };
  }

  return {
    props: { post },
    // Regenerate the page at most once every hour
    revalidate: 3600,
  };
}

export async function getStaticPaths() {
  // Pre-generate the most popular posts
  const popularPosts = await fetchPopularPosts();
  
  return {
    paths: popularPosts.map((post) => ({
      params: { slug: post.slug }
    })),
    // Enable ISR for other posts
    fallback: 'blocking'
  };
}

// App Router equivalent
// app/blog/[slug]/page.tsx
export default async function BlogPost({ params }) {
  const post = await fetchPost(params.slug);
  
  return (
    <article>
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}

export const revalidate = 3600; // ISR revalidation`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Advanced Caching Strategies
          </h2>

          <h3 className="text-xl font-semibold mb-3">
            Edge Caching with Custom Headers
          </h3>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/api/data/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=86400, stale-while-revalidate=604800'
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          },
        ],
      },
    ];
  },
};

// API route with custom caching
// pages/api/posts.js
export default function handler(req, res) {
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=3600, stale-while-revalidate=86400'
  );
  
  const posts = getPosts();
  res.json(posts);
}`}
            </pre>
          </div>

          <h3 className="text-xl font-semibold mb-3">
            Client-Side Caching with SWR
          </h3>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`import useSWR from 'swr';

// Custom fetcher with built-in error handling
const fetcher = async (url) => {
  const res = await fetch(url);
  if (!res.ok) {
    const error = new Error('Failed to fetch');
    error.status = res.status;
    throw error;
  }
  return res.json();
};

function UserProfile({ userId }) {
  const { data, error, isLoading, mutate } = useSWR(
    \`/api/users/\${userId}\`,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      refreshInterval: 30000, // Refresh every 30 seconds
      dedupingInterval: 5000,
      onError: (error) => {
        console.error('User fetch error:', error);
      }
    }
  );

  // Optimistic updates
  const updateUser = async (newData) => {
    mutate({ ...data, ...newData }, false);
    
    try {
      await fetch(\`/api/users/\${userId}\`, {
        method: 'PATCH',
        body: JSON.stringify(newData),
      });
      mutate(); // Revalidate
    } catch (error) {
      mutate(); // Rollback on error
    }
  };

  if (error) return <ErrorMessage error={error} />;
  if (isLoading) return <UserSkeleton />;
  
  return <UserCard user={data} onUpdate={updateUser} />;
}`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Bundle Analysis and Code Splitting
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Understanding your bundle composition is crucial for optimization.
            Next.js provides excellent tools for analysis.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Package.json scripts for bundle analysis
{
  "scripts": {
    "analyze": "ANALYZE=true npm run build",
    "analyze:server": "BUNDLE_ANALYZE=server npm run build",
    "analyze:browser": "BUNDLE_ANALYZE=browser npm run build"
  }
}

// next.config.js with analyzer
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  // Optimize imports
  experimental: {
    optimizePackageImports: ['lodash', 'date-fns', 'lucide-react'],
  },
  
  // Tree shaking for specific packages
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        'lodash': 'lodash-es',
      };
    }
    return config;
  },
});

// Strategic code splitting
import dynamic from 'next/dynamic';

// Heavy components
const Chart = dynamic(() => import('./Chart'), {
  ssr: false,
  loading: () => <ChartSkeleton />
});

// Route-based splitting
const AdminPanel = dynamic(() => import('./AdminPanel'), {
  ssr: false,
});

// Feature-based splitting
const AdvancedFeatures = dynamic(
  () => import('./AdvancedFeatures').then(mod => mod.AdvancedFeatures),
  { ssr: false }
);`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Database and API Optimization
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                Connection Pooling
              </h4>
              <div className="bg-black/40 rounded-lg p-3 border border-white/10 mb-3">
                <pre className="text-xs text-cyan-300">
                  {`// lib/db.js
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export { pool };`}
                </pre>
              </div>
            </div>

            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                API Response Caching
              </h4>
              <div className="bg-black/40 rounded-lg p-3 border border-white/10 mb-3">
                <pre className="text-xs text-cyan-300">
                  {`// Middleware for API caching
export function withCache(handler, ttl = 3600) {
  return async (req, res) => {
    const key = req.url;
    const cached = await redis.get(key);
    
    if (cached) {
      return res.json(JSON.parse(cached));
    }
    
    const result = await handler(req, res);
    await redis.setex(key, ttl, JSON.stringify(result));
    return result;
  };
}`}
                </pre>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Performance Monitoring
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Continuous monitoring helps you catch performance regressions early
            and optimize based on real user data.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Custom performance tracking
// pages/_app.js
import { reportWebVitals } from '../lib/vitals';

export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export function reportWebVitals(metric) {
  // Send to analytics
  if (metric.label === 'web-vital') {
    analytics.track('Web Vital', {
      name: metric.name,
      value: metric.value,
      id: metric.id,
      page: window.location.pathname,
    });
  }
  
  // Send to monitoring service
  fetch('/api/vitals', {
    method: 'POST',
    body: JSON.stringify(metric),
  });
}

// Real User Monitoring with custom metrics
function trackCustomMetric(name, value) {
  if ('performance' in window) {
    performance.mark(\`\${name}-start\`);
    // ... operation
    performance.mark(\`\${name}-end\`);
    performance.measure(name, \`\${name}-start\`, \`\${name}-end\`);
  }
}`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Edge Runtime Optimization
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            The Edge Runtime offers superior performance for many use cases, but
            requires specific optimization techniques.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Edge API route optimization
// pages/api/edge-example.js
export default function handler(request) {
  const url = new URL(request.url);
  const userAgent = request.headers.get('user-agent');
  
  // Efficient string operations for edge
  const isMobile = /Mobile|Android|iPhone/.test(userAgent);
  const country = request.headers.get('cf-ipcountry') || 'US';
  
  // Use native Web APIs for better performance
  const response = Response.json({
    message: 'Hello from the edge!',
    isMobile,
    country,
    timestamp: Date.now(),
  });
  
  // Set appropriate caching headers
  response.headers.set('Cache-Control', 'public, max-age=60');
  
  return response;
}

export const config = {
  runtime: 'edge',
};

// Edge middleware for request optimization
// middleware.js
import { NextResponse } from 'next/server';

export function middleware(request) {
  // Geographic routing
  const country = request.geo?.country || 'US';
  
  if (country === 'CN') {
    return NextResponse.redirect(new URL('/cn', request.url));
  }
  
  // A/B testing at the edge
  const bucket = Math.random() > 0.5 ? 'a' : 'b';
  const response = NextResponse.next();
  response.cookies.set('experiment', bucket);
  
  return response;
}`}
            </pre>
          </div>

          <div className="space-y-4 mb-8">
            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Performance Checklist
              </h4>
              <ul className="text-sm text-white/75 space-y-1">
                <li>• ✅ Optimize images with proper sizing and formats</li>
                <li>• ✅ Implement ISR for semi-dynamic content</li>
                <li>• ✅ Use edge caching for static assets</li>
                <li>• ✅ Monitor Core Web Vitals continuously</li>
                <li>• ✅ Analyze bundle size regularly</li>
                <li>• ✅ Implement proper error boundaries</li>
              </ul>
            </div>
          </div>

          <div className="glass holo-border rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-3 text-violet-300">
              Key Takeaways
            </h3>
            <ul className="space-y-2 text-white/80">
              <li>• ISR provides the best of static and dynamic rendering</li>
              <li>
                • Proper caching strategies can dramatically reduce server load
              </li>
              <li>• Bundle analysis should be part of your regular workflow</li>
              <li>
                • Edge runtime offers superior performance for lightweight
                operations
              </li>
              <li>• Monitor real user metrics, not just synthetic tests</li>
            </ul>
          </div>

          <p className="text-white/80 leading-relaxed">
            Next.js performance optimization is an ongoing process that requires
            understanding your application's specific needs and user patterns.
            Start with the fundamentals—proper image optimization and
            caching—then gradually implement advanced techniques like ISR and
            edge computing. Remember, the goal isn't just fast loading times,
            but consistent, predictable performance that creates delightful user
            experiences.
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
