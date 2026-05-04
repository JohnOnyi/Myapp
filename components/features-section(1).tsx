import { GraduationCap, Shield, TrendingUp, Wallet, Zap, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: GraduationCap,
    title: "Expert Education",
    description:
      "Learn from industry experts with comprehensive courses on trading, blockchain technology, and DeFi protocols.",
  },
  {
    icon: Shield,
    title: "Secure Buying",
    description:
      "Buy crypto safely with bank-level security, cold storage, and 2FA protection for all your transactions.",
  },
  {
    icon: TrendingUp,
    title: "Market Insights",
    description:
      "Access real-time market analysis, price alerts, and AI-powered trading signals to make informed decisions.",
  },
  {
    icon: Wallet,
    title: "Low Fees",
    description:
      "Enjoy the lowest fees in the industry at just 0.1% per trade. Keep more of your profits.",
  },
  {
    icon: Zap,
    title: "Instant Execution",
    description:
      "Lightning-fast order execution with zero slippage. Trade at the price you see on screen.",
  },
  {
    icon: Users,
    title: "Community Support",
    description:
      "Join a thriving community of traders. Get support, share strategies, and grow together.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Why Choose Us
          </span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl text-balance">
            Everything You Need to Succeed
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground text-pretty">
            From beginner-friendly education to advanced trading tools, we provide the complete
            crypto experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-foreground mt-4">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
