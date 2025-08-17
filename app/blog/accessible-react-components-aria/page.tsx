import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AccessibleReactPost() {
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
              Dec 20, 2024
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />9 min read
            </span>
            <button className="flex items-center gap-1 hover:text-neon-cyan transition-colors focus-outline">
              <Share2 size={14} />
              Share
            </button>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Building Accessible React Components with ARIA
          </h1>

          <div className="flex flex-wrap gap-2 mb-8">
            {["Accessibility", "React", "ARIA", "UX"].map((tag) => (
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
            alt="Accessible React Components"
            fill
            className="object-cover"
          />
        </div>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            Building accessible React components isn't just about
            compliance—it's about creating inclusive experiences that work for
            everyone. Learn how to leverage ARIA attributes and modern
            accessibility patterns to build truly accessible interfaces.
          </p>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            The Foundation: Semantic HTML
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Before diving into ARIA, remember that semantic HTML provides the
            foundation for accessibility. Use the right elements for the right
            purpose.
          </p>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// ❌ Avoid this
<div onClick={handleClick}>Submit</div>

// ✅ Better - semantic HTML
<button onClick={handleClick}>Submit</button>

// ✅ Best - with proper attributes
<button 
  onClick={handleClick}
  disabled={isLoading}
  aria-describedby="submit-help"
>
  {isLoading ? 'Submitting...' : 'Submit'}
</button>
<div id="submit-help" className="sr-only">
  Submits the form and redirects to confirmation page
</div>`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Essential ARIA Patterns
          </h2>

          <h3 className="text-xl font-semibold mb-3">1. Modal Dialogs</h3>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (isOpen) {
      previousFocus.current = document.activeElement;
      dialogRef.current?.focus();
    } else {
      previousFocus.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
    >
      <div
        ref={dialogRef}
        className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        <h2 id="dialog-title" className="text-lg font-semibold mb-4">
          {title}
        </h2>
        {children}
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-gray-200 rounded">
          Close
        </button>
      </div>
    </div>
  );
}`}
            </pre>
          </div>

          <h3 className="text-xl font-semibold mb-3">
            2. Accessible Form Components
          </h3>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`function FormField({ 
  label, 
  error, 
  required, 
  children, 
  helpText,
  ...props 
}) {
  const fieldId = useId();
  const errorId = \`\${fieldId}-error\`;
  const helpId = \`\${fieldId}-help\`;

  return (
    <div className="form-field">
      <label htmlFor={fieldId} className="block font-medium mb-1">
        {label}
        {required && <span aria-label="required" className="text-red-500">*</span>}
      </label>
      
      {helpText && (
        <div id={helpId} className="text-sm text-gray-600 mb-2">
          {helpText}
        </div>
      )}
      
      {React.cloneElement(children, {
        id: fieldId,
        'aria-invalid': error ? 'true' : 'false',
        'aria-describedby': [
          error ? errorId : null,
          helpText ? helpId : null,
        ].filter(Boolean).join(' ') || undefined,
        ...props,
      })}
      
      {error && (
        <div 
          id={errorId} 
          role="alert" 
          className="text-red-600 text-sm mt-1"
        >
          {error}
        </div>
      )}
    </div>
  );
}

// Usage
<FormField 
  label="Email Address" 
  required 
  error={errors.email}
  helpText="We'll never share your email with anyone else"
>
  <input 
    type="email" 
    value={email} 
    onChange={(e) => setEmail(e.target.value)}
    className="w-full border rounded px-3 py-2"
  />
</FormField>`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Advanced ARIA Patterns
          </h2>

          <h3 className="text-xl font-semibold mb-3">Accordion Component</h3>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`function Accordion({ items }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handleKeyDown = (e, index) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        const nextIndex = (index + 1) % items.length;
        document.getElementById(\`accordion-header-\${nextIndex}\`)?.focus();
        break;
      case 'ArrowUp':
        e.preventDefault();
        const prevIndex = index === 0 ? items.length - 1 : index - 1;
        document.getElementById(\`accordion-header-\${prevIndex}\`)?.focus();
        break;
      case 'Home':
        e.preventDefault();
        document.getElementById('accordion-header-0')?.focus();
        break;
      case 'End':
        e.preventDefault();
        document.getElementById(\`accordion-header-\${items.length - 1}\`)?.focus();
        break;
    }
  };

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <div key={index} className="border-b">
          <h3>
            <button
              id={\`accordion-header-\${index}\`}
              aria-expanded={expandedIndex === index}
              aria-controls={\`accordion-panel-\${index}\`}
              onClick={() => setExpandedIndex(
                expandedIndex === index ? null : index
              )}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-full text-left p-4 hover:bg-gray-50 focus:outline-none focus:ring-2"
            >
              <span className="flex items-center justify-between">
                {item.title}
                <span aria-hidden="true">
                  {expandedIndex === index ? '−' : '+'}
                </span>
              </span>
            </button>
          </h3>
          
          <div
            id={\`accordion-panel-\${index}\`}
            role="region"
            aria-labelledby={\`accordion-header-\${index}\`}
            hidden={expandedIndex !== index}
            className="p-4 bg-gray-50"
          >
            {item.content}
          </div>
        </div>
      ))}
    </div>
  );
}`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Screen Reader Testing
          </h2>

          <p className="text-white/80 mb-6 leading-relaxed">
            Real accessibility testing requires using actual assistive
            technologies. Here's how to test effectively:
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                Screen Reader Testing
              </h4>
              <ul className="text-sm text-white/80 space-y-1">
                <li>
                  • <strong>NVDA (Windows):</strong> Free, widely used
                </li>
                <li>
                  • <strong>JAWS (Windows):</strong> Most popular commercial
                  option
                </li>
                <li>
                  • <strong>VoiceOver (macOS):</strong> Built-in, excellent for
                  testing
                </li>
                <li>
                  • <strong>Orca (Linux):</strong> Open source option
                </li>
              </ul>
            </div>

            <div className="glass holo-border rounded-xl p-6">
              <h4 className="text-lg font-semibold mb-3 text-violet-300">
                Testing Checklist
              </h4>
              <ul className="text-sm text-white/80 space-y-1">
                <li>• Navigate using only keyboard</li>
                <li>• Test with screen reader enabled</li>
                <li>• Verify focus management</li>
                <li>• Check color contrast ratios</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Automated Testing Integration
          </h2>

          <div className="bg-black/40 rounded-lg p-4 mb-6 border border-white/10">
            <pre className="text-sm text-cyan-300 overflow-x-auto">
              {`// Jest + Testing Library accessibility tests
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';

expect.extend(toHaveNoViolations);

describe('Modal Component', () => {
  test('should be accessible', async () => {
    const { container } = render(
      <Modal isOpen={true} title="Test Modal" onClose={() => {}}>
        <p>Modal content</p>
      </Modal>
    );
    
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('should trap focus', async () => {
    const user = userEvent.setup();
    render(
      <Modal isOpen={true} title="Test Modal" onClose={() => {}}>
        <input placeholder="First input" />
        <input placeholder="Second input" />
        <button>Action</button>
      </Modal>
    );

    // Focus should be trapped within modal
    await user.tab();
    expect(screen.getByPlaceholderText('First input')).toHaveFocus();
    
    await user.tab();
    expect(screen.getByPlaceholderText('Second input')).toHaveFocus();
    
    await user.tab();
    expect(screen.getByRole('button', { name: 'Action' })).toHaveFocus();
  });

  test('should close on Escape key', async () => {
    const mockClose = jest.fn();
    const user = userEvent.setup();
    
    render(
      <Modal isOpen={true} title="Test Modal" onClose={mockClose}>
        <p>Modal content</p>
      </Modal>
    );

    await user.keyboard('{Escape}');
    expect(mockClose).toHaveBeenCalled();
  });
});`}
            </pre>
          </div>

          <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
            Common Accessibility Pitfalls
          </h2>

          <div className="space-y-4 mb-8">
            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                1. Missing Focus Management
              </h4>
              <p className="text-sm text-white/75 mb-2">
                When content changes dynamically, ensure focus is managed
                appropriately.
              </p>
              <div className="bg-black/40 rounded-lg p-3 border border-white/10">
                <pre className="text-xs text-cyan-300">
                  {`// ❌ Don't lose focus
function SearchResults({ results }) {
  return <div>{results.map(...)}</div>;
}

// ✅ Announce changes and manage focus
function SearchResults({ results, query }) {
  const announceRef = useRef();
  
  useEffect(() => {
    announceRef.current?.focus();
  }, [results]);

  return (
    <div>
      <div 
        ref={announceRef}
        tabIndex={-1}
        aria-live="polite"
        className="sr-only"
      >
        {results.length} results found for "{query}"
      </div>
      {results.map(...)}
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                2. Inadequate Color Contrast
              </h4>
              <p className="text-sm text-white/75">
                Ensure text meets WCAG contrast requirements: 4.5:1 for normal
                text, 3:1 for large text.
              </p>
            </div>

            <div className="glass holo-border rounded-lg p-4">
              <h4 className="font-semibold text-cyan-300 mb-2">
                3. Missing Alternative Text
              </h4>
              <p className="text-sm text-white/75">
                Every meaningful image needs descriptive alt text. Decorative
                images should have empty alt attributes.
              </p>
            </div>
          </div>

          <div className="glass holo-border rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-3 text-violet-300">
              Key Takeaways
            </h3>
            <ul className="space-y-2 text-white/80">
              <li>• Start with semantic HTML before adding ARIA</li>
              <li>• Focus management is crucial for dynamic content</li>
              <li>• Test with real assistive technologies</li>
              <li>• Automate accessibility testing in your CI/CD pipeline</li>
              <li>
                • Accessibility benefits everyone, not just users with
                disabilities
              </li>
            </ul>
          </div>

          <p className="text-white/80 leading-relaxed">
            Building accessible React components requires intentional design and
            testing, but the investment pays off in creating inclusive
            experiences. Start with the basics—semantic HTML and proper focus
            management—then gradually incorporate more advanced ARIA patterns as
            needed. Remember, accessibility is not a feature you add at the end;
            it's a fundamental aspect of good user experience design.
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
