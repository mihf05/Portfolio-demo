import { Header } from "@/components/header"
import { StarField } from "@/components/star-field"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { notFound } from "next/navigation"

const blogPosts = {
  "building-scalable-web-apps-nextjs-15": {
    title: "Building Scalable Web Applications with Next.js 15",
    date: "2024-03-15",
    readTime: "8 min read",
    category: "Development",
    image: "/nextjs-development.png",
    content: `
      <p>Next.js 15 introduces groundbreaking features that revolutionize how we build web applications. In this comprehensive guide, we'll explore the latest capabilities and best practices.</p>
      
      <h2>The Power of Server Components</h2>
      <p>Server Components represent a paradigm shift in React development. They allow us to render components on the server, reducing JavaScript bundle sizes and improving initial page load times.</p>
      
      <h2>App Router Deep Dive</h2>
      <p>The App Router provides a more intuitive way to structure your application with file-based routing, layouts, and nested routes. Let's explore how to leverage these features effectively.</p>
      
      <h2>Performance Optimization</h2>
      <p>Learn advanced techniques for optimizing your Next.js applications, including code splitting, image optimization, and caching strategies.</p>
      
      <h2>Conclusion</h2>
      <p>Next.js 15 empowers developers to build faster, more scalable applications with less effort. By embracing these new features, you can create exceptional user experiences.</p>
    `,
  },
  "art-of-ui-ux-design": {
    title: "The Art of UI/UX Design: Creating Exceptional User Experiences",
    date: "2024-03-10",
    readTime: "6 min read",
    category: "Design",
    image: "/ui-ux-design-concept.png",
    content: `
      <p>Great design is invisible. It guides users effortlessly through their journey, anticipating needs and removing friction at every step.</p>
      
      <h2>Understanding User Psychology</h2>
      <p>Before diving into pixels and colors, we must understand how users think and behave. User psychology forms the foundation of effective design.</p>
      
      <h2>Design Principles That Matter</h2>
      <p>Consistency, hierarchy, and feedback are just a few principles that separate good design from great design. Let's explore each in detail.</p>
      
      <h2>The Design Process</h2>
      <p>From research to prototyping to testing, a structured design process ensures we create solutions that truly serve our users.</p>
    `,
  },
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug as keyof typeof blogPosts]

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <StarField />
      <Header />

      <main className="relative z-10 pt-24 pb-20">
        <article className="container mx-auto px-4 max-w-4xl">
          <Link href="/blog">
            <Button variant="ghost" className="mb-8 group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Button>
          </Link>

          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              {post.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{post.title}</h1>
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>

          <div className="relative h-96 rounded-lg overflow-hidden mb-12">
            <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div className="prose prose-invert prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
      </main>
    </div>
  )
}
