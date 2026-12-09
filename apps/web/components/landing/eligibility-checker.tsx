"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search, CheckCircle2, Info } from "lucide-react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import Link from "next/link";

// Common countries for the demo
const countries = [
  { code: "ST", name: "Stocks", flag: "📈" },
  { code: "BD", name: "Bonds", flag: "🏛️" },
  { code: "ET", name: "Exchange-traded funds", flag: "📊" },
  { code: "MF", name: "Mutual funds", flag: "🧺" },
  { code: "RE", name: "Real estate", flag: "🏠" },
  { code: "CS", name: "Cash and equivalents", flag: "💵" },
  { code: "CM", name: "Commodities", flag: "🪙" },
  { code: "IN", name: "Index investing", flag: "📉" },
  { code: "DI", name: "Diversification", flag: "🧩" },
  { code: "RI", name: "Retirement planning", flag: "🌱" },
];

export function EligibilityChecker() {
  const [nationality, setNationality] = useState("");
  const [destination, setDestination] = useState("");
  const [result, setResult] = useState<{ from: string; to: string } | null>(
    null,
  );

  const handleCheck = () => {
    if (!nationality || !destination) return;
    setResult({ from: nationality, to: destination });
  };

  const fromCountry = countries.find((c) => c.code === result?.from);
  const toCountry = countries.find((c) => c.code === result?.to);

  return (
    <section id="eligibility" className="py-20 bg-sunrise/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Explore Investment Topics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose two topics to explore and start with clear, beginner-friendly educational resources.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-card rounded-2xl border border-border shadow-elevated p-8">
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5">
                  I want to explore
                </label>
                <Select value={nationality} onValueChange={setNationality}>
                  <SelectTrigger className="h-12 text-base">
                    <SelectValue placeholder="Select an investment topic..." />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5">
                  Compare it with
                </label>
                <Select value={destination} onValueChange={setDestination}>
                  <SelectTrigger className="h-12 text-base">
                    <SelectValue placeholder="Select another topic..." />
                  </SelectTrigger>
                  <SelectContent>
                    {countries
                      .filter((c) => c.code !== nationality)
                      .map((c) => (
                        <SelectItem key={c.code} value={c.code}>
                          {c.flag} {c.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              size="xl"
              variant="brand"
              className="w-full text-base gap-2"
              disabled={!nationality || !destination}
              onClick={handleCheck}
            >
              <Search className="h-4 w-4" />
              Explore These Topics
              <ArrowRight className="h-4 w-4" />
            </Button>

            {result && (
              <div className="mt-6 rounded-2xl border border-success/20 bg-success/10 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-success" />
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Your learning path is ready
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Explore InvestCore learning resources covering {fromCountry?.name} and {toCountry?.name}. This is general education, not a personal investment recommendation.
                    </p>
                    <Button asChild variant="brand" size="sm" className="mt-4">
                      <Link
                        href={`/explorer?from=${result.from}&to=${result.to}`}
                      >
                        Explore learning resources
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Quick info */}
            <div className="mt-6 grid sm:grid-cols-3 gap-3">
              {[
                {
                  icon: CheckCircle2,
                  color: "text-success",
                  label: "Instant results",
                },
                { icon: Info, color: "text-coral", label: "Core concepts" },
                {
                  icon: CheckCircle2,
                  color: "text-success",
                  label: "Learn at your own pace",
                },
              ].map(({ icon: Icon, color, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-sm text-muted-foreground bg-sand/45 rounded-lg px-3 py-2"
                >
                  <Icon className={`h-4 w-4 ${color} shrink-0`} />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
