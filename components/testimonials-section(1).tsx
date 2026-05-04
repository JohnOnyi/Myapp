import { Star, Quote } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Alex Chen",
    role: "Day Trader",
    initials: "AC",
    content:
      "The courses here completely transformed my trading. I went from losing money to consistent profits in just 3 months. The community support is incredible.",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "DeFi Investor",
    initials: "SJ",
    content:
      "Finally, a platform that combines education with actual trading! The DeFi masterclass alone saved me from so many mistakes. Highly recommend!",
    rating: 5,
  },
  {
    name: "Michael Park",
    role: "Software Developer",
    initials: "MP",
    content:
      "As a developer, the blockchain course was exactly what I needed. Clear, comprehensive, and practical. Now I&apos;m building my own dApps!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Complete Beginner",
    initials: "ER",
    content:
      "I knew nothing about crypto when I started. The fundamentals course broke everything down perfectly. Now I&apos;m confidently making my own trades.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Portfolio Manager",
    initials: "DK",
    content:
      "The market insights and trading signals are incredibly accurate. My portfolio has grown 150% since I started using this platform. Worth every penny.",
    rating: 5,
  },
  {
    name: "Lisa Wang",
    role: "Crypto Enthusiast",
    initials: "LW",
    content:
      "Low fees, great education, amazing community. What more could you ask for? This is the only platform you need for your crypto journey.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            What Our Community Says
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground text-pretty">
            Join thousands of successful traders who started their journey with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="bg-card border-border hover:border-primary/30 transition-all duration-300"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <div className="relative">
                  <Quote className="absolute -top-2 -left-1 h-6 w-6 text-primary/20" />
                  <p className="text-muted-foreground pl-5">{testimonial.content}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
