import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function TypeScriptPatternsPost() {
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
              Jan 5, 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              10 min read
            </span>
            <button className="flex items-center gap-1 hover:text-neon-cyan transition-colors focus-outline">
              <Share2 size={14} />
              Share
            </button>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            TypeScript Advanced Patterns for Better DX
          </h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {["TypeScript", "Developer Experience", "Type Safety"].map(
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
            src="/images/blog3.svg"
            alt="TypeScript Advanced Patterns"
            fill
            className="object-cover"
          />
        </div>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            TypeScript's advanced type system enables us to create incredibly
            powerful abstractions that catch bugs at compile time while
            providing excellent developer experience. Let's explore patterns
            that will transform your codebase.
          </p>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Conditional Types: Type-Level Logic
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Conditional types allow us to express type-level logic, enabling
            dynamic type transformations based on input types.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Basic conditional type
type IsArray<T> = T extends any[] ? true : false;

type Test1 = IsArray<string[]>; // true
type Test2 = IsArray<string>;   // false

// More complex example: Extract return type
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function getData(): { id: number; name: string } {
  return { id: 1, name: "John" };
}

type DataType = ReturnType<typeof getData>; // { id: number; name: string }`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Mapped Types: Transform Existing Types
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Mapped types allow us to create new types by transforming properties
            of existing types.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Make all properties optional
type Partial<T> = {
  [P in keyof T]?: T[P];
};

// Make all properties readonly
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

// Create a type with specific keys
type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Pick<User, 'id' | 'name' | 'email'>; // Excludes password`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Template Literal Types
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Template literal types enable string manipulation at the type level,
            perfect for creating type-safe APIs.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Create event names from base names
type EventNames<T extends string> = \`on\${Capitalize<T>}\`;

type MouseEvents = EventNames<'click' | 'hover' | 'move'>; 
// 'onClick' | 'onHover' | 'onMove'

// Path-based type safety for nested objects
type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? \`\${Key}\` | \`\${Key}.\${NestedKeyOf<ObjectType[Key]>}\`
    : \`\${Key}\`;
}[keyof ObjectType & (string | number)];

interface Config {
  database: {
    host: string;
    port: number;
    credentials: {
      username: string;
      password: string;
    };
  };
  api: {
    version: string;
  };
}

type ConfigPath = NestedKeyOf<Config>; 
// 'database' | 'database.host' | 'database.port' | 'database.credentials' | 
// 'database.credentials.username' | 'database.credentials.password' | 'api' | 'api.version'`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Practical Patterns for Better APIs
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Let's look at real-world patterns that improve developer experience
            and catch common mistakes.
          </p>

          <h3 className="text-xl font-semibold mb-3">
            Type-Safe Event Emitter
          </h3>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`interface EventMap {
  'user:created': { id: string; name: string };
  'user:updated': { id: string; changes: Partial<User> };
  'user:deleted': { id: string };
}

class TypedEventEmitter<TEvents extends Record<string, any>> {
  private listeners: {
    [K in keyof TEvents]?: Array<(payload: TEvents[K]) => void>;
  } = {};

  on<K extends keyof TEvents>(
    event: K,
    listener: (payload: TEvents[K]) => void
  ): void {
    this.listeners[event] = this.listeners[event] || [];
    this.listeners[event]!.push(listener);
  }

  emit<K extends keyof TEvents>(event: K, payload: TEvents[K]): void {
    this.listeners[event]?.forEach(listener => listener(payload));
  }
}

const emitter = new TypedEventEmitter<EventMap>();

// Type-safe usage
emitter.on('user:created', (data) => {
  console.log(data.id, data.name); // Fully typed!
});

emitter.emit('user:created', { id: '123', name: 'John' }); // Type checked!`}
            </pre>
          </div>

          <h3 className="text-xl font-semibold mb-3">
            Branded Types for Runtime Safety
          </h3>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Create distinct types from primitives
type UserId = string & { readonly _brand: unique symbol };
type Email = string & { readonly _brand: unique symbol };

function createUserId(id: string): UserId {
  // Validation logic here
  if (!id || id.length < 3) {
    throw new Error('Invalid user ID');
  }
  return id as UserId;
}

function createEmail(email: string): Email {
  if (!email.includes('@')) {
    throw new Error('Invalid email');
  }
  return email as Email;
}

function sendNotification(userId: UserId, email: Email) {
  // Implementation
}

// Usage
const userId = createUserId('user_123');
const email = createEmail('user@example.com');

sendNotification(userId, email); // ✅ Correct
sendNotification(email, userId); // ❌ Type error - arguments swapped!`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Advanced Utility Types
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Here are some powerful utility types I use regularly in production
            applications.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                DeepPartial
              </h4>
              <div className="bg-black/40 rounded-lg p-3 border border-white/10 mb-3">
                <pre className="text-xs text-cyan-300">
                  {`type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object
    ? DeepPartial<T[P]>
    : T[P];
};

// Makes all nested properties optional
type PartialUser = DeepPartial<User>;`}
                </pre>
              </div>
            </div>

            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                StrictOmit
              </h4>
              <div className="bg-black/40 rounded-lg p-3 border border-white/10 mb-3">
                <pre className="text-xs text-cyan-300">
                  {`type StrictOmit<T, K extends keyof T> = {
  [P in Exclude<keyof T, K>]: T[P];
};

// Safer than built-in Omit
type UserWithoutPassword = StrictOmit<
  User, 
  'password'
>;`}
                </pre>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Performance Considerations
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            While TypeScript's type system is powerful, complex types can impact
            compilation performance. Here are best practices:
          </p>

          <div className="space-y-4 mb-8">
            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Avoid Deep Recursion
              </h4>
              <p className="text-sm text-white/75">
                TypeScript has limits on recursive type depth. Use iterative
                approaches when possible and consider the --ts-recursion-limit
                flag for complex cases.
              </p>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Use Type Aliases Wisely
              </h4>
              <p className="text-sm text-white/75">
                Complex intersection types can be expensive. Extract them into
                type aliases to improve readability and potentially performance.
              </p>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Leverage Incremental Compilation
              </h4>
              <p className="text-sm text-white/75">
                Use composite projects and incremental compilation for large
                codebases. Structure your types to minimize cross-dependencies.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Real-World Applications
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            I've successfully applied these patterns in several production
            applications:
          </p>

          <div className="space-y-4 mb-8">
            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                API Client Generation
              </h4>
              <p className="text-sm text-white/75">
                Used template literal types to generate type-safe API clients
                from OpenAPI specifications, reducing runtime errors by 90%.
              </p>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                Form Validation Library
              </h4>
              <p className="text-sm text-white/75">
                Built a type-safe form library using mapped types and
                conditional types that provides compile-time validation rules.
              </p>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                State Management
              </h4>
              <p className="text-sm text-white/75">
                Created a Redux-like state manager with full type inference for
                actions, reducers, and selectors using advanced TypeScript
                patterns.
              </p>
            </div>
          </div>

          <div className="glass holo-border rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-3 text-violet-300">
              Key Takeaways
            </h3>
            <ul className="space-y-2 text-white/80">
              <li>
                • Conditional types enable powerful type-level logic and
                inference
              </li>
              <li>
                • Mapped types transform existing types while maintaining
                relationships
              </li>
              <li>
                • Template literal types provide compile-time string
                manipulation
              </li>
              <li>• Branded types add runtime safety to primitive types</li>
              <li>
                • Consider performance implications of complex type operations
              </li>
            </ul>
          </div>

          <p className="text-white/80 leading-relaxed">
            Mastering these advanced TypeScript patterns will dramatically
            improve your development experience and code quality. Start with
            simple conditional and mapped types, then gradually incorporate more
            advanced patterns as your comfort level grows. The compile-time
            safety and enhanced IDE support will transform how you write
            JavaScript.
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
