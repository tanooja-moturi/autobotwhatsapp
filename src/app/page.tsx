"use client";

import { FeatureCard } from "./components/feature-card";
import { MessageCircle, Zap, BarChart3, ArrowRight, Users, Shield, Clock, Smartphone, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/80 border-b border-white/50 supports-[backdrop-filter:blur()]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                AutobotWA
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 font-medium transition">Features</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 font-medium transition">Pricing</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 font-medium transition">Contact</a>
            </div>
            <div className="flex items-center space-x-3">
              <button className="text-gray-600 hover:text-gray-900 font-medium hidden md:block">Login</button>
              <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-24 pb-32 relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-500 to-emerald-500">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-400/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-400/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000" />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-teal-500/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-500" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent mb-8 leading-tight drop-shadow-2xl">
              Automate WhatsApp
              <span className="block bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">with AI</span>
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-teal-50/90 mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
              Build intelligent chatbots, auto-replies, and analytics. 
              <span className="font-semibold">Never miss a customer message again.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button className="bg-white text-emerald-600 px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto">
                Start Free Trial
              </button>
              <button className="border-2 border-white/30 text-white/90 px-10 py-4 rounded-2xl font-semibold text-lg hover:border-white/50 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center gap-2 group">
                Watch Demo <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <p className="text-teal-100/80 text-sm font-medium">
              🚀 No credit card required · 14-day free trial · Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-32 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
              Everything you need
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Turn WhatsApp into your most powerful sales and support channel with intelligent automation.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <FeatureCard
              icon={MessageCircle}
              title="AI Chatbots"
              description="24/7 conversational AI that understands customer intent and responds naturally."
              color="from-emerald-500/20 to-teal-400/20"
              accentColor="text-emerald-500"
            />
            <FeatureCard
              icon={Zap}
              title="Smart Auto-Replies"
              description="Instant responses based on keywords, FAQs, and customer behavior patterns."
              color="from-teal-500/20 to-emerald-400/20"
              accentColor="text-teal-500"
            />
            <FeatureCard
              icon={BarChart3}
              title="Real-time Analytics"
              description="Track conversations, response times, and conversion rates with beautiful dashboards."
              color="from-emerald-500/20 to-teal-400/20"
              accentColor="text-emerald-500"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-24 bg-gradient-to-r from-emerald-500/5 to-teal-500/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent mb-2">
                10K+
              </div>
              <p className="text-gray-600 font-semibold">Active Bots</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent mb-2">
                99.9%
              </div>
              <p className="text-gray-600 font-semibold">Uptime</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent mb-2">
                2M+
              </div>
              <p className="text-gray-600 font-semibold">Messages</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent mb-2">
                24/7
              </div>
              <p className="text-gray-600 font-semibold">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
              Trusted by the best
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join 10,000+ businesses automating WhatsApp with AutobotWA
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/50 backdrop-blur-sm border border-white/30 rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center mb-1">
                    <Star className="w-5 h-5 text-emerald-500 fill-emerald-500" />
                    <Star className="w-5 h-5 text-emerald-500 fill-emerald-500" />
                    <Star className="w-5 h-5 text-emerald-500 fill-emerald-500" />
                    <Star className="w-5 h-5 text-emerald-500 fill-emerald-500" />
                    <Star className="w-5 h-5 text-emerald-500 fill-emerald-500" />
                  </div>
                  <p className="text-sm font-semibold text-emerald-600">5.0 rating</p>
                </div>
              </div>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                "Automated 80% of our WhatsApp support in one week. Response time went from hours to seconds."
              </p>
              <div className="font-semibold text-gray-900">Sarah Chen</div>
              <div className="text-gray-500 text-sm">E-commerce Founder</div>
            </div>

            <div className="bg-white/50 backdrop-blur-sm border border-white/30 rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group md:col-span-2">
              <p className="text-2xl font-semibold text-gray-900 mb-8 leading-relaxed">
                "This is hands down the best WhatsApp automation tool we've used. Setup took 15 minutes and ROI was immediate."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl flex items-center justify-center mr-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-xl text-gray-900">Mike Patel</div>
                  <div className="text-gray-500">Head of Growth, ScaleUp</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-32 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
            Simple pricing
          </h2>
          <p className="text-xl text-gray-600 mb-16 max-w-2xl mx-auto">
            One plan. Unlimited possibilities. Upgrade only when you scale.
          </p>
          
          <div className="bg-white/70 backdrop-blur-sm border border-white/40 rounded-3xl p-12 shadow-2xl max-w-2xl mx-auto hover:shadow-3xl transition-all duration-500">
            <div className="bg-emerald-500/20 border border-emerald-200 rounded-2xl p-4 inline-flex items-center mb-8">
              <span className="text-emerald-600 font-bold text-sm uppercase tracking-wide px-3 py-1 rounded-full bg-emerald-100/50">Most Popular</span>
            </div>
            
            <div className="text-6xl font-black mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              $19
              <span className="text-3xl font-normal text-gray-500">/month</span>
            </div>
            
            <div className="space-y-4 mb-12">
              <div className="flex items-center text-left">
                <Clock className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0" />
                <span>Up to 5,000 conversations/month</span>
              </div>
              <div className="flex items-center text-left">
                <Smartphone className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0" />
                <span>Unlimited WhatsApp numbers</span>
              </div>
              <div className="flex items-center text-left">
                <BarChart3 className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0" />
                <span>Advanced analytics dashboard</span>
              </div>
            </div>
            
            <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-8 px-12 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300">
              Start Free Trial
            </button>
            <p className="text-gray-500 text-sm mt-6">No credit card required</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-black py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-2xl bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                  AutobotWA
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-xs">
                Automate WhatsApp conversations with AI-powered chatbots and analytics.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Product</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">Changelog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Company</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Press</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Support</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Status</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>© {new Date().getFullYear()} AutobotWA. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Terms</a>
              <a href="#" className="hover:text-white transition">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}  