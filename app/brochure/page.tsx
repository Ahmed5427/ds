'use client';

import ParallaxHero from '@/components/ParallaxHero';
import AnimatedSection from '@/components/AnimatedSection';
import TextReveal from '@/components/TextReveal';
import FeatureCard from '@/components/FeatureCard';
import MetricCard from '@/components/MetricCard';
import { motion } from 'framer-motion';
import { DollarSign, Zap, Star, Shield, TrendingUp, Clock } from 'lucide-react';

export default function BrochurePage() {
  return (
    <main className="bg-charcoal-950 text-white overflow-hidden">
      {/* Hero Section */}
      <ParallaxHero />

      {/* Problem Statement Section */}
      <section className="relative py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 border border-copper-500/30 rounded-full bg-copper-500/5 mb-6">
                <span className="text-copper-400 text-sm font-inter tracking-wider uppercase">
                  The Challenge
                </span>
              </div>
              <TextReveal 
                text="Traditional room service is broken" 
                className="text-5xl font-outfit font-light text-white mb-6"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center p-6">
                <div className="text-4xl font-outfit font-bold text-copper-400 mb-3">£3-5</div>
                <div className="text-gray-300 font-inter">Labor cost per order</div>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl font-outfit font-bold text-copper-400 mb-3">40%+</div>
                <div className="text-gray-300 font-inter">Revenue lost to inefficiency</div>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl font-outfit font-bold text-copper-400 mb-3">24/7</div>
                <div className="text-gray-300 font-inter">Guest expectations</div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Background accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-copper-500/5 rounded-full blur-3xl -z-10" />
      </section>

      {/* Solution Section */}
      <section className="relative py-32 px-8 bg-gradient-to-b from-charcoal-950 to-charcoal-900">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-2 border border-copper-500/30 rounded-full bg-copper-500/5 mb-6">
                <span className="text-copper-400 text-sm font-inter tracking-wider uppercase">
                  Our Solution
                </span>
              </div>
              <h2 className="text-5xl font-outfit font-light text-white mb-6">
                AI-Powered Room Service
                <br />
                <span className="text-copper-400 font-normal">That Actually Makes Money</span>
              </h2>
              <p className="text-xl text-gray-400 font-inter max-w-3xl mx-auto">
                Transform your room service into a high-margin revenue channel with intelligent automation
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<DollarSign />}
              title="Revenue Growth"
              description="Convert room service from a cost center into your most profitable channel"
              metrics={[
                "60-75% profit margins",
                "AI-powered intelligent upselling",
                "Higher average order values",
                "24/7 revenue generation"
              ]}
              delay={0.1}
            />

            <FeatureCard
              icon={<Zap />}
              title="Operational Excellence"
              description="Slash operational costs while improving service quality and accuracy"
              metrics={[
                "94-98% labor cost reduction",
                "Zero missed orders",
                "Instant POS integration",
                "Real-time order tracking"
              ]}
              delay={0.2}
            />

            <FeatureCard
              icon={<Star />}
              title="Luxury Experience"
              description="Deliver the premium service your guests expect, powered by AI"
              metrics={[
                "Natural voice ordering",
                "Multi-channel access (voice, chat, QR)",
                "Personalized recommendations",
                "Zero wait times"
              ]}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="relative py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-2 border border-copper-500/30 rounded-full bg-copper-500/5 mb-6">
                <span className="text-copper-400 text-sm font-inter tracking-wider uppercase">
                  Proven Results
                </span>
              </div>
              <h2 className="text-5xl font-outfit font-light text-white mb-6">
                Real Numbers from
                <span className="text-copper-400 font-normal"> Live Deployments</span>
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-16 max-w-5xl mx-auto">
            <MetricCard
              value="£0.11"
              label="Cost per order"
              sublabel="vs £3-5 traditional labor"
              delay={0.1}
            />
            <MetricCard
              value="98%"
              label="Order accuracy"
              sublabel="Zero human error"
              delay={0.2}
            />
            <MetricCard
              value="24/7"
              label="Availability"
              sublabel="Never miss a sale"
              delay={0.3}
            />
          </div>

          {/* Additional metrics row */}
          <AnimatedSection delay={0.5}>
            <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto mt-20">
              <div className="bg-gradient-to-br from-charcoal-800/30 to-charcoal-900/30 border border-copper-500/10 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-copper-500/10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="text-copper-400 w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-outfit font-medium text-white">ROI Timeline</h3>
                </div>
                <p className="text-gray-400 font-inter mb-4">
                  Most hotels see positive ROI within 2-3 months of deployment
                </p>
                <div className="text-copper-400 font-inter text-sm">
                  Average payback period: 8-12 weeks
                </div>
              </div>

              <div className="bg-gradient-to-br from-charcoal-800/30 to-charcoal-900/30 border border-copper-500/10 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-copper-500/10 rounded-lg flex items-center justify-center">
                    <Clock className="text-copper-400 w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-outfit font-medium text-white">Fast Deployment</h3>
                </div>
                <p className="text-gray-400 font-inter mb-4">
                  Go live in as little as 2-3 weeks with our streamlined onboarding
                </p>
                <div className="text-copper-400 font-inter text-sm">
                  Full training and support included
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Background accent */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-copper-500/5 rounded-full blur-3xl -z-10" />
      </section>

      {/* Technology Section */}
      <section className="relative py-32 px-8 bg-gradient-to-b from-charcoal-900 to-charcoal-950">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 border border-copper-500/30 rounded-full bg-copper-500/5 mb-6">
                <span className="text-copper-400 text-sm font-inter tracking-wider uppercase">
                  Enterprise Technology
                </span>
              </div>
              <h2 className="text-5xl font-outfit font-light text-white mb-6">
                Built for Luxury Hotels
              </h2>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="bg-gradient-to-br from-charcoal-800/50 to-charcoal-900/50 border border-copper-500/10 rounded-2xl p-12 max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-outfit font-medium text-white mb-6 flex items-center gap-3">
                    <Shield className="text-copper-400 w-7 h-7" />
                    Security & Compliance
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'SOC2 Type II certified',
                      'GDPR compliant data handling',
                      'End-to-end encryption',
                      'Isolated AI processing',
                      'Regular security audits'
                    ].map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3 text-gray-300 font-inter"
                      >
                        <div className="w-2 h-2 bg-copper-500 rounded-full" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-outfit font-medium text-white mb-6">
                    Seamless Integration
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'Works with 100+ POS systems',
                      'PMS integration via Hapi Cloud',
                      'Existing menu sync',
                      'Multi-language support',
                      'Custom branding options'
                    ].map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3 text-gray-300 font-inter"
                      >
                        <div className="w-2 h-2 bg-copper-500 rounded-full" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <AnimatedSection>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-br from-copper-500 to-copper-600 rounded-3xl p-16 relative overflow-hidden"
            >
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 border border-white rounded-full" />
                <div className="absolute bottom-0 left-0 w-48 h-48 border border-white rounded-full" />
              </div>

              <div className="relative z-10">
                <h2 className="text-5xl font-outfit font-bold text-white mb-6">
                  Ready to Transform Your Room Service?
                </h2>
                <p className="text-xl text-white/90 font-inter mb-10 max-w-2xl mx-auto">
                  Join leading luxury hotels generating 60-75% profit margins with AI-powered ordering
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-5 bg-white text-copper-600 font-inter font-bold text-lg rounded-lg transition-all duration-300 hover:shadow-2xl"
                  >
                    Download Full Brochure
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-5 border-2 border-white text-white font-inter font-bold text-lg rounded-lg transition-all duration-300 hover:bg-white/10"
                  >
                    Schedule Pilot Demo
                  </motion.button>
                </div>

                <div className="mt-10 text-white/80 font-inter">
                  <p className="mb-2">contact@roomserviceai.com | www.roomserviceai.com</p>
                  <p className="text-sm">Powered by AI • Built for Luxury • Designed for Profit</p>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer wave decoration */}
      <div className="h-32 bg-gradient-to-b from-charcoal-950 to-charcoal-900" />
    </main>
  );
}
