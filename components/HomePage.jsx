"use client"
import Link from "next/link";
import LeadModal from "@/components/LeadModal.jsx";
import { useState } from "react";
import { faqCategories } from "@/lib/site-data";
import {
  Lightbulb,
  UserCheck,
  Settings,
  Globe,
  Maximize,
  Target,
  Package,
  MonitorCheck,
  MonitorOff,
  GraduationCap,
  Briefcase,
  Brain,
  Users, ChevronUp,
  BarChart,
  Banknote,
  ArrowRight,
  ChevronDown,
  BarChart2,
  Monitor,
  PlaySquare,
  Headset,
} from "lucide-react";
import React from "react";
import {
  audienceCards,
  edgeItems,
  partnerLogos,
  segmentation,
  stats,
  testimonials,
} from "@/lib/site-data";

const IconMap = {
  Lightbulb,
  UserCheck,
  Settings,
  Globe,
  Maximize,
  Target,
  Package,
  MonitorCheck,
  MonitorOff,
  GraduationCap,
  Briefcase,
  Brain,
  Users,
  BarChart,
  Banknote,
};

function HeroSection() {
  return (
    <section id="home" className="pt-12 pb-16 bg-white">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#f8fbff] via-[#f0f6ff] to-[#e5f0ff] border border-white shadow-[0_20px_60px_-15px_rgba(13,110,253,0.15)] shadow-inner px-8  pb-0 sm:px-16 lg:pt-4 lg:pb-0 flex flex-col-reverse lg:flex-row items-center justify-between backdrop-blur-md">
          {/* Subtle shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-white/40 opacity-70 pointer-events-none"></div>
          <div className="w-full lg:w-1/2 space-y-6 lg:space-y-8 relative z-10 pb-16 pt-8 lg:pt-0 lg:pb-20 text-center lg:text-left flex flex-col items-center lg:items-start">
            <h1 className="text-xl font-bold leading-tight text-foreground sm:text-2xl lg:text-4xl">
              Next-Gen <span className="text-primary">Expertise</span><br />
              For Your <span className="text-primary">Enterprise</span>
            </h1>
            <p className="max-w-lg text-lg sm:text-lg font-medium text-foreground">
              Cultivate high-performance teams through expert learning.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:gap-6">
              {[
                "Tailored Solutions",
                "Industry Insights",
                "Expert Guidance"
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <svg className="h-6 w-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-base font-semibold text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-block rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-dark"
              >
                Enquire Now
              </a>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end items-end relative z-10">
            <img
              src="/hero-avatars.png"
              alt="Hero Avatars"
              className="max-h-[300px] sm:max-h-[400px] lg:max-h-[500px] object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const customStats = stats.slice(0, 3);
  return (
    <section id="stats" className="pb-8 pt-8 bg-white">
      <div className="section-shell">
        <div className="text-center space-y-3">
          <h2 className="text-4xl font-bold text-foreground tracking-tight">
            Our <span className="text-primary">Track Record</span>
          </h2>
          <p className="text-lg font-medium text-muted">
            The Numbers Behind <span className="text-primary">Our Success</span>
          </p>
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-stretch justify-center divide-y md:divide-y-0 md:divide-x divide-border/60">
          {customStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center px-8 py-6 md:py-0 flex-1 max-w-sm mx-auto"
            >
              <div className="inline-flex items-center justify-center rounded-full bg-[#e8f0fe] px-6 py-2.5 mb-4">
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
              </div>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-foreground capitalize">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnerSection() {
  return (
    <section id="clients" className="py-18 bg-white">
      <div className="section-shell space-y-16 py-16">
        <div className="text-center space-y-3 relative z-10">
          <h2 className="text-4xl font-bold text-foreground tracking-tight">
            Our Proven <span className="text-primary">Partnerships</span>
          </h2>
          <p className="text-lg font-medium text-muted">
            Successful Collaborations With the <span className="text-primary">Industry’s Best</span>
          </p>
        </div>

        {/* Container for scrolling/static logos */}
        <div className="relative flex w-full overflow-hidden lg:overflow-visible pt-8">
          <div className="flex w-max lg:w-full items-center justify-center gap-12 lg:gap-16 lg:flex-wrap animate-logo-scroll">
            {/* First set of logos (visible on all screens) */}
            {partnerLogos.map((logo, i) => (
              <div key={`logo-1-${i}`} className="flex items-center justify-center transition-transform shrink-0">
                <img src={logo} alt={`Partner ${i + 1}`} className="h-10 sm:h-12 md:h-16 max-w-[140px] object-contain" />
              </div>
            ))}
            {/* Duplicated set for seamless mobile scrolling (hidden on desktop) */}
            {partnerLogos.map((logo, i) => (
              <div key={`logo-2-${i}`} className="flex lg:hidden items-center justify-center transition-transform shrink-0">
                <img src={logo} alt={`Partner duplicate ${i + 1}`} className="h-10 sm:h-12 md:h-16 max-w-[140px] object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EdgeSection() {
  return (
    <section id="programs" className="py-24 bg-white overflow-hidden">
      <div className="section-shell">
        <div className="text-center space-y-3 mb-24 lg:mb-40 relative z-10">
          <h2 className="text-4xl font-bold text-foreground tracking-tight">
            The <span className="text-primary">Accredian Edge</span>
          </h2>
          <p className="text-lg font-medium text-muted">
            Key Aspects of <span className="text-primary">Our Strategic Training</span>
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="relative w-full max-w-6xl mx-auto hidden lg:flex items-center justify-between z-10">
          {/* Dashed Line Background */}
          <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed border-gray-300 -translate-y-1/2 -z-10"></div>

          {edgeItems.map((item, index) => {
            const Icon = IconMap[item.icon] || Lightbulb;
            const isEven = index % 2 === 1; // index 1, 3, 5 are below

            return (
              <React.Fragment key={item.title}>
                <div className="relative flex flex-col items-center shrink-0 group">
                  {/* Text Box Above */}
                  {!isEven && (
                    <div className="absolute bottom-[calc(100%+2.5rem)] w-48 text-center sm:text-left -ml-24 left-1/2">
                      <h3 className="font-bold text-[15px] leading-tight text-foreground">{item.title}</h3>
                      <p className="text-xs text-muted  leading-relaxed">{item.copy}</p>
                      {/* Vertical Line */}
                      <div className="absolute -bottom-[2.5rem] left-1/2 w-[1px] h-[2.5rem] bg-primary -translate-x-1/2"></div>
                      <div className="absolute -bottom-1 left-1/2 w-1.5 h-1.5 rounded-full bg-primary -translate-x-1/2"></div>
                    </div>
                  )}

                  {/* Node Circle */}
                  <div className="w-[84px] h-[84px] bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-[4px] border-[#e8f1ff] relative z-10 transition-transform duration-300 hover:scale-110 hover:border-primary/30 cursor-default">
                    <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Text Box Below */}
                  {isEven && (
                    <div className="absolute top-[calc(100%+2.5rem)] w-48 text-center sm:text-left -ml-24 left-1/2 ">
                      {/* Vertical Line */}
                      <div className="absolute -top-[2.5rem] left-1/2 w-[1px] h-[2.5rem] bg-primary -translate-x-1/2"></div>
                      <div className="absolute -top-1 left-1/2 w-1.5 h-1.5 rounded-full bg-primary -translate-x-1/2"></div>
                      <h3 className="font-bold text-[15px] leading-tight text-foreground">{item.title}</h3>
                      <p className="text-xs text-muted leading-relaxed ">{item.copy}</p>
                    </div>
                  )}
                </div>

                {/* Arrows */}
                {index < edgeItems.length - 1 && (
                  <div className="flex-1 flex justify-center text-gray-300/80 -mt-1 tracking-[-4px]">
                    <span className="text-xl font-bold">›</span>
                    <span className="text-xl font-bold">›</span>
                    <span className="text-xl font-bold">›</span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Mobile/Tablet Timeline */}
        <div className="lg:hidden space-y-10 relative pl-6 max-w-md mx-auto">
          <div className="absolute top-4 bottom-4 left-6 border-l-2 border-dashed border-gray-300"></div>
          {edgeItems.map((item, index) => {
            const Icon = IconMap[item.icon] || Lightbulb;
            return (
              <div key={item.title} className="relative z-10 flex items-start gap-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-[#e8f1ff] shrink-0 -ml-[2rem]">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="pt-1.5">
                  <h3 className="font-bold text-base text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted mt-1">{item.copy}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SegmentationSection() {
  const images = [
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
  ];

  return (
    <section className="bg-white py-20">
      <div className="section-shell space-y-12">
        <div className="text-center space-y-3 relative z-10">
          <h2 className="text-4xl font-bold text-foreground tracking-tight">
            Tailored <span className="text-primary">Course Segmentation</span>
          </h2>
          <p className="text-lg font-medium text-muted">
            Explore <span className="text-primary">Custom-fit Courses</span> Designed to Address Every Professional Focus
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto relative z-10">
          {segmentation.map((segment, idx) => (
            <div
              key={segment.title}
              className="rounded-[24px] overflow-hidden bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 flex flex-col group cursor-default"
            >
              <div className="h-40 w-full overflow-hidden">
                <img src={images[idx]} alt={segment.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6 text-center flex-1 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-primary mb-2">{segment.title}</h3>
                <p className="text-sm leading-relaxed text-muted">
                  {segment.items.join(", ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AudienceSection() {
  const icons = ["MonitorCheck", "MonitorOff", "GraduationCap", "Briefcase"];

  return (
    <section className="bg-white pb-20">
      <div className="section-shell relative z-10">
        <div className="rounded-[40px] bg-primary overflow-hidden flex flex-col lg:flex-row relative shadow-[0_20px_40px_rgb(13,110,253,0.15)]">

          {/* Left Side: Image & Hero Text */}
          <div className="lg:w-5/12 p-10 lg:p-14 text-white z-10 flex flex-col justify-between">
            <div>
              <p className="text-blue-100 font-medium mb-2 text-sm uppercase tracking-wider">Who Should Join?</p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight mb-8">
                Strategic Skill Enhancement
              </h2>
            </div>
            <div className="relative h-48 lg:h-64 mt-auto -mx-10 lg:-mx-14 -mb-10 lg:-mb-14 overflow-hidden">
              <img
                src="/hero-avatars.png"
                alt="Professionals"
                className="w-full h-full object-cover object-top opacity-90"
              />
            </div>
          </div>

          {/* Right Side: Cards Grid */}
          <div className="lg:w-7/12 p-10 lg:p-14 bg-primary-dark/30 z-10">
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {audienceCards.map((card, idx) => {
                const Icon = IconMap[icons[idx]] || Lightbulb;
                return (
                  <article key={card.title} className="text-white">
                    <div className="mb-4 inline-flex p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                      <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                    <p className="text-sm leading-relaxed text-blue-100/90 pr-4">{card.copy}</p>
                  </article>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function CatFrameworkSection() {
  return (
    <section id="catFramework" className="py-24 overflow-hidden">
      <div className="section-shell">
        <div className="text-center space-y-3 relative z-10 pb-12">
          <h2 className="text-4xl font-bold text-foreground tracking-tight">
            The <span className="text-primary">CAT Framework</span>
          </h2>
          <p className="text-lg font-medium text-muted">
            Our Proven Approach to <span className="text-primary">Learning Excellence</span>
          </p>
        </div>
        <div className="flex justify-center items-center w-full max-w-6xl mx-auto px-4 lg:px-0">
          <img
            src="/catV2.svg"
            alt="The CAT Framework"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}

function DeliveryResultsSection() {
  const steps = [
    {
      title: "Skill Gap Analysis",
      copy: "Assess team skill gaps and developmental needs.",
      icon: "BarChart2"
    },
    {
      title: "Customized Training Plan",
      copy: "Create a tailored roadmap addressing organizational goals.",
      icon: "Monitor"
    },
    {
      title: "Flexible Program Delivery",
      copy: "Deliver adaptable programs aligned with industry and organizational needs.",
      icon: "PlaySquare"
    }
  ];

  return (
    <section className="bg-white py-16 pb-32">
      <div className="section-shell space-y-16">

        <div className="text-center space-y-3 relative z-10">
          <h2 className="text-4xl lg:text-[42px] font-bold text-foreground tracking-tight">
            How We <span className="text-primary">Deliver Results</span> That Matter?
          </h2>
          <p className="text-lg font-medium text-muted">
            A Structured Three-Step Approach to <span className="text-primary">Skill Development</span>
          </p>
        </div>

        <div className="grid gap-8 lg:gap-12 md:grid-cols-3 max-w-6xl mx-auto px-4 lg:px-0">
          {steps.map((step, idx) => {
            const Icon = {
              BarChart2, Monitor, PlaySquare
            }[step.icon];

            return (
              <div key={step.title} className="relative flex flex-col items-center text-center pt-8">

                {/* Bracket styling wrapper */}
                <div className="w-full relative bg-white border border-blue-100 rounded-xl px-6 py-12 shadow-[0_4px_20px_rgb(0,0,0,0.03)] flex flex-col items-center group transition-all hover:shadow-md">

                  {/* Number Badge */}
                  <div className="absolute top-[-15px] left-4 w-10 h-10 bg-white border-2 border-primary/10 text-primary font-bold rounded-full flex items-center justify-center shadow-sm z-20">
                    {idx + 1}
                  </div>

                  {/* Left and Right thick blue borders */}
                  <div className="absolute top-8 bottom-8 left-[-2px] w-[5px] bg-primary rounded-r-md"></div>
                  <div className="absolute top-8 bottom-8 right-[-2px] w-[5px] bg-primary rounded-l-md"></div>

                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-lg mb-6 transform transition-transform group-hover:scale-110">
                    <Icon className="w-7 h-7" strokeWidth={2} />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted px-2">
                    {step.copy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [activeCategory, setActiveCategory] = useState(faqCategories[0].category);
  const [openQuestion, setOpenQuestion] = useState(null);

  const activeCategoryData = faqCategories.find((c) => c.category === activeCategory) || faqCategories[0];

  return (
    <section id="faqs" className="bg-white py-24">
      <div className="section-shell max-w-5xl mx-auto space-y-16">

        {/* Heading */}
        <div className="text-center md:text-left">
          <h2 className="text-[34px] md:text-[38px] font-bold text-foreground tracking-tight">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-[280px_1fr] gap-12 lg:gap-24">

          {/* Left Sidebar / Categories */}
          <div className="flex flex-col gap-4">
            {faqCategories.map((cat) => {
              const isActive = cat.category === activeCategory;
              return (
                <button
                  key={cat.category}
                  onClick={() => {
                    setActiveCategory(cat.category);
                    setOpenQuestion(null);
                  }}
                  className={`w-full py-4 px-6 rounded-lg text-center font-semibold text-[15px] border transition-all ${isActive
                    ? "border-transparent bg-white text-primary shadow-[0_4px_20px_rgb(0,0,0,0.06)]"
                    : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 shadow-sm"
                    }`}
                >
                  {cat.category}
                </button>
              );
            })}
          </div>

          {/* Right Accordion */}
          <div className="flex flex-col">
            {activeCategoryData.questions.map((q, idx) => {
              const isOpen = openQuestion === idx;
              return (
                <div key={idx} className="border-b border-gray-100 last:border-0 py-2">
                  <button
                    onClick={() => setOpenQuestion(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between py-5 text-left focus:outline-none group"
                  >
                    <span className={`text-[15px] pr-8 transition-colors ${isOpen ? "font-bold text-foreground" : "font-semibold text-[#1e293b] group-hover:text-primary"}`}>
                      {q.question}
                    </span>
                    <div className={`shrink-0 transition-colors ${isOpen ? "text-primary" : "text-gray-400 group-hover:text-primary"}`}>
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="pb-6 pt-1 text-[15px] leading-relaxed text-gray-500 animate-in fade-in slide-in-from-top-2">
                      {q.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center pt-8">
          <button onClick={() => window.dispatchEvent(new Event('open-contact-modal'))} className="bg-primary text-white hover:bg-blue-700 transition-colors px-10 py-3.5 rounded-lg font-semibold text-[15px] shadow-md inline-flex items-center">
            Enquire Now
          </button>
        </div>

      </div>
    </section>
  );
}

function TestimonialPreviewSection() {
  return (
    <section id="testimonials" className="bg-white py-16 pb-32">
      <div className="section-shell space-y-12">

        {/* Headings */}
        <div className="text-center space-y-3 relative z-10">
          <h2 className="text-4xl lg:text-[42px] font-bold text-foreground tracking-tight">
            Testimonials from <span className="text-primary">Our Partners</span>
          </h2>
          <p className="text-lg font-medium text-muted">
            What <span className="text-primary">Our Clients</span> Are Saying
          </p>
        </div>

        {/* Cards Grid / Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Inject style to hide scrollbar */}
          <style dangerouslySetInnerHTML={{
            __html: `
            .hide-scrollbar::-webkit-scrollbar { display: none; }
            .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}} />

          <div className="flex gap-6 overflow-x-auto pb-8 pt-4 px-4 lg:px-0 snap-x snap-mandatory hide-scrollbar">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.company}
                className="shrink-0 w-[85vw] md:w-[500px] lg:w-[540px] snap-center rounded-2xl border border-border/80 bg-white p-8 lg:p-10 shadow-[0_2px_10px_rgb(0,0,0,0.02)] flex flex-col justify-start"
              >
                <div className="h-16 mb-6 flex items-center justify-start">
                  <img
                    src={testimonial.logo}
                    alt={`${testimonial.company} Logo`}
                    className="max-h-full max-w-[140px] object-contain"
                  />
                </div>
                <p className="text-[15px] leading-8 font-medium text-[#4b5563]">
                  {testimonial.quote}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Massive CTA Banner */}
        <div className="max-w-6xl mx-auto mt-16 lg:mt-24">
          <div className="bg-primary rounded-[28px] overflow-hidden p-8 lg:p-12 relative flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            {/* Background Decorative Circles */}
            <div className="absolute -bottom-[50%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/5 rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-[60%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/5 rounded-full pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left gap-6 lg:gap-8 relative z-10 w-full">

              {/* Headset Icon */}
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg shrink-0">
                <Headset className="w-10 h-10 text-primary" strokeWidth={1.5} />
              </div>

              {/* CTA Text */}
              <div className="flex flex-col justify-center pt-2">
                <h3 className="text-3xl lg:text-[32px] font-bold text-white mb-2 leading-tight">
                  Want to Learn More About Our Training Solutions?
                </h3>
                <p className="text-[17px] text-white/90 font-medium">
                  Get Expert Guidance for Your Team&apos;s Success!
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="relative z-10 shrink-0 w-full lg:w-auto flex justify-center">
              <button onClick={() => window.dispatchEvent(new Event('open-contact-modal'))} className="bg-white text-primary hover:bg-gray-50 transition-colors px-8 py-4 rounded-xl font-semibold text-[15px] flex items-center gap-2 shadow-sm whitespace-nowrap inline-flex">
                Contact Us
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <PartnerSection />
      <EdgeSection />
      <SegmentationSection />
      <AudienceSection />
      <CatFrameworkSection />
      <DeliveryResultsSection />
      <FaqSection />
      <TestimonialPreviewSection />
      <LeadModal />
    </>
  );
}
