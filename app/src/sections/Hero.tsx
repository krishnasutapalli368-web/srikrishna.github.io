import { useEffect, useState, useRef } from 'react';
import { ArrowDown, Github, Linkedin, Twitter, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);

  const roles = ['Data Scientist', 'ML Engineer', 'Data Analyst', 'Problem Solver'];
  const currentRole = roles[0];

  // Typing effect
  useEffect(() => {
    if (currentIndex < currentRole.length) {
      const timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, currentRole]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Data visualization background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Greeting */}
        <div className="opacity-0 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          <p className="text-zinc-400 text-lg mb-4">Hi, I'm</p>
        </div>

        {/* Name */}
        <h1 className="opacity-0 animate-slide-up text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
          Alex Chen
        </h1>

        {/* Role with typing effect */}
        <div className="opacity-0 animate-slide-up mb-8" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          <span className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gradient">
            {displayText}
            <span
              className={`inline-block w-0.5 h-8 bg-blue-500 ml-1 align-middle transition-opacity ${
                showCursor ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </span>
        </div>

        {/* Tagline */}
        <p className="opacity-0 animate-slide-up text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
          Turning raw data into actionable insights. I build predictive models,
          uncover patterns, and create visualizations that tell compelling stories.
        </p>

        {/* CTA Buttons */}
        <div className="opacity-0 animate-slide-up flex flex-col sm:flex-row gap-4 justify-center mb-12" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
          <Button
            onClick={scrollToProjects}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 rounded-lg text-lg font-medium transition-all hover:scale-105 hover:glow-blue"
          >
            <BarChart3 className="mr-2 h-5 w-5" />
            View My Projects
          </Button>
          <Button
            variant="outline"
            onClick={scrollToContact}
            className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white px-8 py-6 rounded-lg text-lg font-medium transition-all hover:scale-105"
          >
            Download Resume
          </Button>
        </div>

        {/* Stats */}
        <div className="opacity-0 animate-slide-up flex flex-wrap justify-center gap-8 sm:gap-12" style={{ animationDelay: '0.7s', animationFillMode: 'forwards' }}>
          {[
            { value: '10+', label: 'Projects' },
            { value: '5+', label: 'Tools' },
            { value: '1000+', label: 'Hours of Analysis' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-zinc-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="opacity-0 animate-slide-up flex justify-center gap-6 mt-12" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
          {[
            { icon: Github, href: '#', label: 'GitHub' },
            { icon: Linkedin, href: '#', label: 'LinkedIn' },
            { icon: Twitter, href: '#', label: 'Twitter' },
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="text-zinc-500 hover:text-blue-400 transition-colors"
              aria-label={social.label}
            >
              <social.icon size={24} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={scrollToProjects}
          className="text-zinc-500 hover:text-white transition-colors"
          aria-label="Scroll to projects"
        >
          <ArrowDown size={24} />
        </button>
      </div>
    </section>
  );
}
