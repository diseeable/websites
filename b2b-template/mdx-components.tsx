import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: '#0a0a0a', marginBottom: '24px', marginTop: '48px' }}>
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2, color: '#0a0a0a', marginBottom: '16px', marginTop: '40px' }}>
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.01em', color: '#0a0a0a', marginBottom: '12px', marginTop: '32px' }}>
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 style={{ fontSize: '17px', fontWeight: 700, letterSpacing: '-0.01em', color: '#0a0a0a', marginBottom: '10px', marginTop: '28px' }}>
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#444444', marginBottom: '20px' }}>
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul style={{ paddingLeft: '24px', marginBottom: '20px', color: '#444444', lineHeight: 1.8 }}>
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol style={{ paddingLeft: '24px', marginBottom: '20px', color: '#444444', lineHeight: 1.8 }}>
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li style={{ marginBottom: '8px', fontSize: '16px' }}>
        {children}
      </li>
    ),
    blockquote: ({ children }) => (
      <blockquote style={{ borderLeft: '3px solid #e4e4e4', paddingLeft: '24px', margin: '32px 0', color: '#888888', fontStyle: 'italic' }}>
        {children}
      </blockquote>
    ),
    code: ({ children }) => (
      <code style={{ background: '#f5f5f5', padding: '2px 6px', borderRadius: '3px', fontSize: '14px', fontFamily: 'monospace', color: '#0a0a0a' }}>
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre style={{ background: '#f5f5f5', padding: '24px', borderRadius: '4px', overflow: 'auto', marginBottom: '24px', fontSize: '14px', lineHeight: 1.6 }}>
        {children}
      </pre>
    ),
    hr: () => (
      <hr style={{ border: 'none', borderTop: '1px solid #e4e4e4', margin: '40px 0' }} />
    ),
    a: ({ href, children }) => (
      <a href={href} style={{ color: '#0a0a0a', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
        {children}
      </a>
    ),
    ...components,
  }
}
