'use client';
import { motion } from 'framer-motion';
import {
  Zap, Shield, Bell, FileCheck, CreditCard, HeadphonesIcon,
  Globe, BarChart3, RefreshCw,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Start with the Basics',
    description: 'Understand essential investing concepts, from returns and diversification to compounding and time horizon.',
    color: 'text-warning bg-warning/10',
  },
  {
    icon: Shield,
    title: 'Risk Comes First',
    description: 'Learn how volatility, uncertainty, and potential losses fit into every investment decision.',
    color: 'text-coral bg-brand-soft',
  },
  {
    icon: Bell,
    title: 'Market Awareness',
    description: 'Follow market themes and economic developments without confusing noise or exaggerated predictions.',
    color: 'text-brand bg-brand-soft',
  },
  {
    icon: FileCheck,
    title: 'Research with Context',
    description: 'Use clear frameworks to compare ideas, understand fundamentals, and ask better research questions.',
    color: 'text-success bg-success/10',
  },
  {
    icon: CreditCard,
    title: 'Understand Asset Classes',
    description: 'Explore the characteristics of shares, bonds, funds, cash, and other common investment categories.',
    color: 'text-brand bg-brand-soft',
  },
  {
    icon: HeadphonesIcon,
    title: 'Practical Guidance',
    description: 'Build a repeatable learning process with approachable explanations and useful checklists.',
    color: 'text-destructive bg-destructive/10',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description: 'Learn how different regions, industries, and economies connect to global markets.',
    color: 'text-brand bg-brand-soft',
  },
  {
    icon: BarChart3,
    title: 'Think Beyond Headlines',
    description: 'Put market moves into context and distinguish short-term noise from long-term themes.',
    color: 'text-coral bg-coral/15',
  },
  {
    icon: RefreshCw,
    title: 'Build Better Habits',
    description: 'Learn about consistency, diversification, patience, and reviewing your goals over time.',
    color: 'text-success bg-success/10',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-brand uppercase tracking-wider">The InvestCore Approach</span>
          <h2 className="mt-2 text-4xl font-bold text-foreground">
            Built for More Informed Investors
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Clear explanations and practical frameworks to help you understand investing, evaluate risk, and make decisions with care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 rounded-2xl border border-border/70 hover:border-brand-soft hover:shadow-soft transition-all duration-200 cursor-default"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.color} mb-4`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
