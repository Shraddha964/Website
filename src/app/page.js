"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { UserPlus, Users, CalendarCheck, MessageCircle, HeartHandshake } from "lucide-react";

/* ------------- Static data ------------- */
const ISSUES = [
  "Stress & Anxiety","Relationship Problems","Overthinking","Confidence Issues",
  "Loneliness","Work Pressure","Family Conflicts","Anger Management","Sleep Problems","Emotional Imbalance",
];

const SERVICES = [
  { title: "Individual Therapy", description: "One-on-one sessions tailored to your needs." },
  { title: "Couples Therapy", description: "Improve communication and rebuild connection." },
  { title: "Child & Adolescent Support", description: "Age-appropriate support and family guidance." },
  { title: "Career & Work Stress", description: "Tools to manage workplace pressure and burnout." },
  { title: "Teletherapy", description: "Remote sessions — flexible and confidential." },
];

const WHY_CHOOSE = [
  "Certified, experienced psychologists",
  "Secure & confidential sessions",
  "Evidence-based approaches",
  "Flexible scheduling and modalities",
];

const TESTIMONIALS = [
  { text: "I felt heard and supported. The sessions changed my life." },
  { text: "Professional, compassionate, and practical guidance." },
];

/* ------------- Page (root) ------------- */
export default function HomePage() {
  return (
    <div className="font-sans bg-white text-black">
      <Section1Hero />
      <Section2About />
      <Section3Issues />
      <ServicesSection />
      <HowItWorks />
      <WhyPeopleChoose />
      <TestimonialsSection />
      <CallToAction />
      <Footer />
    </div>
  );
}

/* ------------------ Hero Section ------------------ */
function Section1Hero() {
  return (
    <header className="min-h-[520px] flex items-center bg-[#5d665f] px-4 py-12 text-white">
      <div className="max-w-5xl mx-auto w-full grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-white/30 text-white text-sm font-medium">
            Safe • Private • Certified
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold text-orange-400 leading-tight">
            Your Safe Space to Talk, Heal & Grow
          </h1>

          <p className="mt-4 text-white/90 text-lg max-w-xl">
            Get private, judgement-free sessions with certified psychologists.
            For stress, anxiety, relationship issues, overthinking — or anything troubling your mind.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#about" className="inline-flex items-center px-6 py-3 rounded-md bg-white text-[#5d665f] font-semibold shadow hover:bg-gray-200 transition">
              Learn More
            </Link>
            <Link href="#book" className="inline-flex items-center px-6 py-3 rounded-md bg-orange-400 text-white font-semibold shadow hover:bg-orange-500 transition">
              Book Session
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-md bg-white/20 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/30">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/40 flex items-center justify-center text-white font-bold">
                💬
              </div>
              <div>
                <p className="text-sm text-black font-semibold">Instant Support</p>
                <p className="text-xs text-white/80">Secure & confidential chats with licensed pros</p>
              </div>
            </div>

            <div className="mt-6 bg-white/30 rounded-lg p-4 border border-white/20">
              <p className="text-sm text-white font-medium">Next available</p>
              <div className="mt-2 flex items-center justify-between">
                <div>
                  <p className="text-sm text-white font-semibold">Dr. Priya Sharma</p>
                  <p className="text-xs text-white/80">Clinical Psychologist</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-white">Today</p>
                  <p className="text-xs text-white/70">4:30 pm</p>
                </div>
              </div>
            </div>

            <div className="mt-4 text-center">
              <Link href="#book" className="inline-block px-4 py-2 rounded-md bg-white text-[#5d665f] font-semibold">Book 30 min</Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ------------------ About Section ------------------ */
function Section2About() {
  return (
    <section id="about" className="w-full bg-white py-20 px-6 text-center max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-orange-400">Dr. Healer</h2>
      <p className="text-lg text-black/90 mt-4">Life can feel heavy sometimes.</p>
      <p className="text-lg text-black/90 mt-3">Dr. Healer connects you with trusted psychologists who truly listen and care.</p>
      <p className="text-lg text-black/90 mt-3">Our goal is to make mental wellness accessible, comfortable, and stigma-free.</p>
      <p className="text-lg text-black/90 mt-3">A place where you can talk freely, feel supported, and start healing.</p>
    </section>
  );
}

/* ------------------ Issues Section ------------------ */
function Section3Issues() {
  return (
    <section id="issues" className="w-full bg-[#5d665f] py-10 px-4 text-orange-400">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h3 className="text-4xl sm:text-5xl font-extrabold">Issues We Help With</h3>
        <p className="mt-4 text-white/90 text-lg max-w-2xl mx-auto">Whatever you’re facing, we’re here to help you through it.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto px-2">
        {ISSUES.map((item, idx) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="relative flex items-start gap-4 p-6 rounded-xl bg-white text-[#5d665f] shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden"
          >
            <span className="absolute inset-0 pointer-events-none">
              <span className="block absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent"></span>
            </span>

            <span className="inline-flex h-12 w-12 rounded-full bg-[#5d665f]/20 text-[#5d665f] items-center justify-center">✔</span>

            <div>
              <h4 className="text-lg font-semibold">{item}</h4>
              <p className="text-sm text-gray-600">Support available with evidence-based approaches.</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ------------------ Services Section ------------------ */
function ServicesSection() {
  const services = [
    { title: "Counselling", description: "Talk to certified psychologists for emotional support." },
    { title: "Stress Management", description: "Learn techniques to reduce stress and feel better." },
    { title: "Relationship Therapy", description: "Resolve conflicts and improve your relationships." },
    { title: "Anxiety Therapy", description: "Get guidance to manage anxiety and fear." },
    { title: "Career Guidance", description: "Find clarity and direction for your career path." },
  ];

  return (
    <section className="w-full bg-white py-20 px-6 text-center">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-orange-500">Our Services</h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, idx) => (
            <article key={idx} className="relative group bg-[#5d665f] text-white rounded-xl p-6 shadow-md hover:shadow-2xl transition overflow-hidden cursor-pointer" aria-labelledby={`service-${idx}`}>
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="relative z-10 transform group-hover:scale-105 transition duration-300">
                <h3 id={`service-${idx}`} className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-200 text-sm">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------ How it works (stacked with icons) ------------------ */
export function HowItWorks() {
  const steps = [
    { icon: <UserPlus className="w-6 h-6 text-white" />, title: "Sign Up", description: "Create your account in seconds" },
    { icon: <Users className="w-6 h-6 text-white" />, title: "Choose Your Psychologist", description: "View profiles & pick the right match" },
    { icon: <CalendarCheck className="w-6 h-6 text-white" />, title: "Schedule a Session", description: "Select a time that suits you" },
    { icon: <MessageCircle className="w-6 h-6 text-white" />, title: "Start Talking", description: "Video/audio/chat therapy" },
    { icon: <HeartHandshake className="w-6 h-6 text-white" />, title: "Receive Continuous Support", description: "Get follow-ups and guidance" },
  ];

  return (
    <section className="py-3 bg-[#5d665f]">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-orange-400">How It Works</h2>

        <div className="mt-8 flex flex-col gap-4">
          {steps.map((step, index) => (
            <div key={index} className="p-5 backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl shadow-lg hover:bg-white/30 transition">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center bg-indigo-600 rounded-full">{step.icon}</div>

                <div className="text-left">
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="text-gray-200">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-lg font-medium mt-10 text-white">Simple. Safe. Supportive.</p>
      </div>
    </section>
  );
}
/* ------------------ Why People Choose ------------------ */
function WhyPeopleChoose() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10 text-orange-400">Why People Choose Dr. Healer</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {WHY_CHOOSE.map((point, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-5 bg-gray-50 border rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div className="w-4 h-4 mt-2 bg-indigo-600 rounded-full" />
              <p className="text-gray-700 text-lg">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------ Testimonials ------------------ */
function TestimonialsSection() {
  return (
    <section className="py-16 bg-[#5d665f]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10 text-orange-400">Testimonials</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-white border rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-800 text-lg italic">“{item.text}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------ Call to Action ------------------ */
function CallToAction() {
  return (
    <section id="book" className="py-20 bg-white text-black">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-orange-500">
          Start your journey to mental wellness today.
        </h2>

        <p className="text-lg sm:text-xl mb-8 text-gray-700">
          We’re here to walk with you every step of the way.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            href="/book"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gray-600 text-white font-semibold shadow-md hover:bg-black transition"
          >
            Book Your First Session
          </Link>

          <Link
            href="/get-started"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-black text-black font-semibold hover:bg-black/5 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------ Footer ------------------ */
function Footer() {
  return (
    <footer className="bg-[#5d665f] text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-xl font-bold text-orange-400 mb-3">Dr. Healer</h2>
            <p className="text-white opacity-90">Your trusted online mental wellness partner.</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-orange-400 mb-3">Contact Us</h3>
            <p className="text-white">📞 +91 98765 43210</p>
            <p className="text-white">📧 support@drhealer.com</p>
            <p className="text-white">🏢 Mumbai, India</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-orange-400 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-white">
              <li className="hover:text-white transition cursor-pointer">About Us</li>
              <li className="hover:text-white transition cursor-pointer">Services</li>
              <li className="hover:text-white transition cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white transition cursor-pointer">Contact</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-5 text-center text-sm opacity-70">
          © {new Date().getFullYear()} Dr. Healer. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
