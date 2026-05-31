declare module '*.mdx' {
  import type { ComponentType } from 'react'
  interface PostMetadata {
    title: string;
    description: string;
    date: string;
    author: string;
    readTime: string;
  }
  const MDXContent: ComponentType
  export const metadata: PostMetadata
  export default MDXContent
}
