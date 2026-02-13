import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Code2, Database, LineChart } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
}

const skills: Skill[] = [
  { name: 'Python', level: 95 },
  { name: 'SQL', level: 90 },
  { name: 'Machine Learning', level: 85 },
  { name: 'Data Visualization', level: 88 },
  { name: 'Statistics', level: 80 },
];

const education = [
  {
    degree: 'MS in Data Science',
    school: 'Stanford University',
    status: 'In Progress',
    icon: GraduationCap,
  },
  {
    degree: 'BS in Computer Science',
    school: 'UC Berkeley',
    status: 'Completed',
    icon: GraduationCap,
  },
];

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const [width, setWidth] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const timeout = setTimeout(() => {
        setWidth(skill.level);
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [isVisible, skill.level, delay]);

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between mb-2">
        <span className="text-zinc-300 font-medium">{skill.name}</span>
        <span className="text-zinc-500 text-sm">{skill.level}%</span>
      </div>
      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 bg-zinc-950 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Bio */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass rounded-2xl p-8 border border-zinc-800 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Code2 className="text-blue-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white">My Story</h3>
              </div>

              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  I'm a passionate data science enthusiast with a background in
                  computer science and statistics. My journey began with curiosity
                  about how Netflix recommends movies, which led me to dive deep
                  into machine learning and data analysis.
                </p>
                <p>
                  I specialize in building end-to-end data pipelines, from data
                  collection and cleaning to model deployment and visualization.
                  When I'm not coding, you'll find me exploring Kaggle
                  competitions or writing about data science on my blog.
                </p>
              </div>

              {/* Education */}
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <GraduationCap size={20} className="text-green-400" />
                  Education
                </h4>
                <div className="space-y-4">
                  {education.map((edu, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-zinc-900/50 rounded-xl"
                    >
                      <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center flex-shrink-0">
                        <edu.icon size={18} className="text-zinc-400" />
                      </div>
                      <div>
                        <h5 className="text-white font-medium">{edu.degree}</h5>
                        <p className="text-zinc-500 text-sm">{edu.school}</p>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${
                            edu.status === 'In Progress'
                              ? 'bg-blue-500/20 text-blue-400'
                              : 'bg-green-500/20 text-green-400'
                          }`}
                        >
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Skills */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass rounded-2xl p-8 border border-zinc-800 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <Database className="text-green-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white">Core Skills</h3>
              </div>

              <div className="mb-8">
                {skills.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    delay={index * 100}
                  />
                ))}
              </div>

              {/* Additional Info */}
              <div className="pt-6 border-t border-zinc-800">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <LineChart size={20} className="text-blue-400" />
                  What I Do
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Data Cleaning',
                    'Feature Engineering',
                    'Model Training',
                    'Data Visualization',
                    'Statistical Analysis',
                    'API Development',
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-zinc-400 text-sm"
                    >
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
