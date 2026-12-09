'use client';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Start with your goals',
    country: 'Principle 01',
    role: 'Build a clear plan',
    rating: 5,
    text: 'A useful investment plan begins with what you are trying to achieve, when you need the money, and the trade-offs you can accept.',
    avatar: '01',
    color: 'bg-emerald-500',
  },
  {
    name: 'Understand the risk',
    country: 'Principle 02',
    role: 'Know the trade-offs',
    rating: 5,
    text: 'Every investment carries uncertainty. Understanding volatility, potential losses, and your own risk tolerance matters before choosing an asset.',
    avatar: '02',
    color: 'bg-coral',
  },
  {
    name: 'Diversify thoughtfully',
    country: 'Principle 03',
    role: 'Avoid concentration',
    rating: 5,
    text: 'Diversification can help manage concentration risk, though it cannot eliminate risk or guarantee a profit. Learn how different assets behave together.',
    avatar: '03',
    color: 'bg-brand-soft0',
  },
  {
    name: 'Think long term',
    country: 'Principle 04',
    role: 'Stay consistent',
    rating: 5,
    text: 'Short-term market moves can be noisy. A long-term perspective keeps attention on goals, costs, diversification, and the reasons behind a plan.',
    avatar: '04',
    color: 'bg-coral/150',
  },
  {
    name: 'Do your research',
    country: 'Principle 05',
    role: 'Look beyond headlines',
    rating: 5,
    text: 'Research means understanding what you own, how it works, what it costs, and what could go wrong. Avoid decisions based on hype or urgency.',
    avatar: '05',
    color: 'bg-destructive/100',
  },
  {
    name: 'Keep learning',
    country: 'Principle 06',
    role: 'Review and adapt',
    rating: 5,
    text: 'Markets and personal circumstances change. Keep learning, revisit your assumptions, and seek qualified advice when a decision needs personal context.',
    avatar: '06',
    color: 'bg-brand-soft0',
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-sand/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-coral text-coral" />
            ))}
          </div>
          <span className="text-sm font-semibold text-brand uppercase tracking-wider">Investing Principles</span>
          <h2 className="mt-2 text-4xl font-bold text-foreground">
            A More Thoughtful Way to Invest
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Build your understanding around principles that matter over the long term
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-card rounded-2xl p-6 border border-border/70 shadow-card hover:shadow-soft transition-shadow"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-coral text-coral" />
                ))}
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed mb-5">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                  <p className="text-xs text-muted-foreground/70">{t.country}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
