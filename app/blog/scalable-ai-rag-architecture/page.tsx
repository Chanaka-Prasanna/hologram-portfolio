import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function BlogPostPage() {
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
              Jan 15, 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />8 min read
            </span>
            <button className="flex items-center gap-1 hover:text-neon-cyan transition-colors focus-outline">
              <Share2 size={14} />
              Share
            </button>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Building Scalable AI Applications with RAG Architecture
          </h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {["AI", "RAG", "LangChain", "Vector DB"].map((tag) => (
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
            src="/images/blog1.svg"
            alt="RAG Architecture"
            fill
            className="object-cover"
          />
        </div>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            Retrieval-Augmented Generation (RAG) has emerged as a game-changing
            approach for building AI applications that combine the power of
            large language models with real-time, contextual data retrieval.
          </p>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            What is RAG Architecture?
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            RAG architecture addresses one of the fundamental limitations of
            traditional language models: their reliance on static training data.
            By integrating a retrieval system, RAG enables models to access and
            utilize up-to-date information, making them more accurate and
            contextually relevant.
          </p>

          <div className="glass holo-border rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-3 text-violet-300">
              Key Components of RAG
            </h3>
            <ul className="space-y-2 text-white/80">
              <li>
                • <strong>Vector Database:</strong> Stores embeddings of your
                knowledge base
              </li>
              <li>
                • <strong>Retrieval System:</strong> Finds relevant documents
                based on user queries
              </li>
              <li>
                • <strong>Language Model:</strong> Generates responses using
                retrieved context
              </li>
              <li>
                • <strong>Orchestration Layer:</strong> Coordinates the entire
                pipeline
              </li>
            </ul>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Building Your First RAG Application
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Let's walk through the process of building a production-ready RAG
            application using modern tools and frameworks.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            1. Setting Up the Vector Database
          </h3>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`import { Pinecone } from '@pinecone-database/pinecone';

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
  environment: process.env.PINECONE_ENVIRONMENT,
});

const index = pinecone.index('your-index-name');`}
            </pre>
          </div>

          <h3 className="text-xl font-semibold mb-3">
            2. Implementing Document Retrieval
          </h3>

          <p className="text-white/80 mb-4 leading-relaxed">
            The retrieval component is crucial for finding relevant context.
            Here's how to implement efficient similarity search:
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`async function retrieveRelevantDocs(query: string, k: number = 5) {
  const queryEmbedding = await getEmbedding(query);
  
  const results = await index.query({
    vector: queryEmbedding,
    topK: k,
    includeMetadata: true,
  });
  
  return results.matches.map(match => match.metadata);
}`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Performance Optimization
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Scaling RAG applications requires careful attention to performance
            bottlenecks. Here are key optimization strategies:
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                Embedding Optimization
              </h4>
              <ul className="text-sm text-white/80 space-y-1">
                <li>• Use efficient embedding models</li>
                <li>• Implement caching strategies</li>
                <li>• Batch processing for bulk operations</li>
              </ul>
            </div>

            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                Retrieval Optimization
              </h4>
              <ul className="text-sm text-white/80 space-y-1">
                <li>• Fine-tune similarity thresholds</li>
                <li>• Implement hybrid search</li>
                <li>• Use metadata filtering</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Real-World Applications
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            RAG architecture has proven successful across various domains. Here
            are some compelling use cases where I've implemented RAG solutions:
          </p>

          <div className="space-y-4 mb-8">
            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Customer Support Automation
              </h4>
              <p className="text-sm text-white/75">
                Built an AI assistant that processes 100k+ daily queries with
                95% accuracy by retrieving from comprehensive knowledge bases.
              </p>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Research Assistant
              </h4>
              <p className="text-sm text-white/75">
                Created a system that helps researchers find relevant papers and
                synthesize insights from vast academic databases.
              </p>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Code Documentation Assistant
              </h4>
              <p className="text-sm text-white/75">
                Developed an AI that helps developers understand complex
                codebases by retrieving relevant code snippets and
                documentation.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Looking Forward
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            The future of RAG applications is incredibly promising. With
            advances in vector databases, more efficient embedding models, and
            improved orchestration frameworks, we're seeing unprecedented
            capabilities in AI-powered applications.
          </p>

          <div className="glass holo-border rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-3 text-violet-300">
              Key Takeaways
            </h3>
            <ul className="space-y-2 text-white/80">
              <li>
                • RAG combines the best of both worlds: powerful LLMs and
                real-time data
              </li>
              <li>
                • Performance optimization is crucial for production deployments
              </li>
              <li>
                • Proper vector database design significantly impacts retrieval
                quality
              </li>
              <li>• Consider hybrid approaches for complex use cases</li>
            </ul>
          </div>

          <p className="text-white/80 leading-relaxed">
            As we continue to push the boundaries of what's possible with AI,
            RAG architecture remains a cornerstone for building intelligent,
            contextual applications. The key is to start simple, measure
            performance, and iterate based on real-world usage patterns.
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
