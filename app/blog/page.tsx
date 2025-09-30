import { Header } from "@/components/header"
import { StarField } from "@/components/star-field"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    id: 1,
    title: "Building Scalable Web Applications with Next.js 15",
    excerpt:
      "Explore the latest features in Next.js 15 and learn how to build performant, scalable web applications with the App Router and Server Components.",
    date: "2024-03-15",
    readTime: "8 min read",
    category: "Development",
    image: "/nextjs-development.png",
    slug: "building-scalable-web-apps-nextjs-15",
  },
  {
    id: 2,
    title: "The Art of UI/UX Design: Creating Exceptional User Experiences",
    excerpt:
      "Dive deep into the principles of modern UI/UX design and discover how to create interfaces that users love and remember.",
    date: "2024-03-10",
    readTime: "6 min read",
    category: "Design",
    image: "/ui-ux-design-concept.png",
    slug: "art-of-ui-ux-design",
  },
  {
    id: 3,
    title: "Optimizing Web Performance: A Comprehensive Guide",
    excerpt:
      "Learn advanced techniques for optimizing web performance, from code splitting to image optimization and everything in between.",
    date: "2024-03-05",
    readTime: "10 min read",
    category: "Performance",
    image: "/web-performance-optimization.png",
    slug: "optimizing-web-performance-guide",
  },
  {
    id: 4,
    title: "Modern CSS Techniques for Responsive Design",
    excerpt:
      "Master modern CSS features like Grid, Flexbox, and Container Queries to create truly responsive and adaptive layouts.",
    date: "2024-02-28",
    readTime: "7 min read",
    category: "CSS",
    image: "/css-responsive-design.jpg",
    slug: "modern-css-responsive-design",
  },
  {
    id: 5,
    title: "TypeScript Best Practices for Large-Scale Applications",
    excerpt:
      "Discover essential TypeScript patterns and best practices that will help you build maintainable and type-safe applications.",
    date: "2024-02-20",
    readTime: "9 min read",
    category: "TypeScript",
    image: "/typescript-code.png",
    slug: "typescript-best-practices",
  },
  {
    id: 6,
    title: "The Future of Web Development: Trends to Watch in 2024",
    excerpt:
      "Stay ahead of the curve with insights into the latest web development trends, from AI integration to edge computing.",
    date: "2024-02-15",
    readTime: "5 min read",
    category: "Trends",
    image: "/future-technology-cityscape.png",
    slug: "future-web-development-2024",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <StarField />
      <Header />

      <main className="relative z-10 pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16 space-y-4 py-12">
            <Badge variant="outline" className="border-primary/30 text-primary">
              Blog
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-balance">Thoughts & Insights</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg text-balance">
              Exploring web development, design, and technology through articles and tutorials.
            </p>
          </div>

          {/* Featured Post */}
          <div className="mb-16">
            <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <img
                    src={blogPosts[0].image || "/placeholder.svg"}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Featured</Badge>
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <Badge variant="secondary" className="w-fit mb-4">
                    {blogPosts[0].category}
                  </Badge>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4 text-balance">{blogPosts[0].title}</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{blogPosts[0].excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(blogPosts[0].date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{blogPosts[0].readTime}</span>
                    </div>
                  </div>
                  <Link href={`/blog/${blogPosts[0].slug}`}>
                    <Button className="w-fit group">
                      Read Article
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(1).map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm h-full transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <Badge variant="secondary" className="mb-3">
                      {post.category}
                    </Badge>
                    <h3 className="text-xl font-bold mb-3 text-balance group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
