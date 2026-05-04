import { Clock, Users, Star, ArrowRight } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const courses = [
  {
    title: "Crypto Trading Fundamentals",
    description: "Master the basics of cryptocurrency trading, from reading charts to executing your first trade.",
    level: "Beginner",
    duration: "4 hours",
    students: "12.5K",
    rating: "4.9",
    image: "from-orange-500/20 to-red-500/20",
    tag: "Most Popular",
  },
  {
    title: "DeFi Masterclass",
    description: "Deep dive into decentralized finance. Learn about yield farming, liquidity pools, and more.",
    level: "Intermediate",
    duration: "6 hours",
    students: "8.2K",
    rating: "4.8",
    image: "from-blue-500/20 to-purple-500/20",
    tag: "Trending",
  },
  {
    title: "Technical Analysis Pro",
    description: "Advanced charting techniques, indicators, and pattern recognition for serious traders.",
    level: "Advanced",
    duration: "8 hours",
    students: "5.1K",
    rating: "4.9",
    image: "from-emerald-500/20 to-teal-500/20",
    tag: "New",
  },
  {
    title: "Blockchain Development",
    description: "Build smart contracts and dApps. Learn Solidity, Web3.js, and blockchain architecture.",
    level: "Advanced",
    duration: "12 hours",
    students: "3.8K",
    rating: "4.7",
    image: "from-pink-500/20 to-rose-500/20",
    tag: null,
  },
]

export function CoursesSection() {
  return (
    <section id="courses" className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Learning Paths
          </span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Popular Courses
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground text-pretty">
            Start your crypto journey with our expert-led courses. From basics to advanced trading strategies.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <Card
              key={course.title}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden group flex flex-col"
            >
              {/* Course Image/Gradient */}
              <div className={`h-32 bg-gradient-to-br ${course.image} relative`}>
                {course.tag && (
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                    {course.tag}
                  </Badge>
                )}
              </div>
              
              <CardHeader className="pb-2">
                <Badge variant="outline" className="w-fit text-xs">
                  {course.level}
                </Badge>
                <h3 className="font-heading font-semibold text-foreground text-lg leading-tight mt-2">
                  {course.title}
                </h3>
              </CardHeader>
              
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {course.description}
                </p>
              </CardContent>
              
              <CardFooter className="flex items-center justify-between pt-0 pb-4">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {course.students}
                  </span>
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-primary">
                  <Star className="h-3.5 w-3.5 fill-primary" />
                  {course.rating}
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link href="#courses">
              View All Courses
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
