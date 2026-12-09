import { CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const tiers = [
  {
    name: "Foundations",
    price: "Free",
    speed: "Learn at your pace",
    features: [
      "Essential investing concepts",
      "Beginner-friendly explainers",
      "Risk and diversification basics",
    ],
  },
  {
    name: "Market Insight",
    price: "Explore",
    speed: "Regular reading",
    features: [
      "Market and economic context",
      "Asset-class explainers",
      "Research checklists",
    ],
  },
  {
    name: "Investor Toolkit",
    price: "Coming soon",
    speed: "Build your own routine",
    features: [
      "Goal-setting frameworks",
      "Portfolio review concepts",
      "Long-term planning resources",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Pricing
          </p>
          <h2 className="mt-3 text-4xl font-bold text-foreground">
            Resources for every stage
          </h2>
          <p className="mt-4 text-muted-foreground">
            Explore educational resources designed to help you build knowledge over time. InvestCore does not execute trades or provide personalized investment recommendations.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className="border-blue-100 transition hover:-translate-y-1 hover:shadow-card"
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground">
                  {tier.name}
                </h3>
                <p className="mt-2 text-3xl font-bold text-brand">
                  {tier.price}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Estimated {tier.speed}
                </p>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 text-success" />{" "}
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
