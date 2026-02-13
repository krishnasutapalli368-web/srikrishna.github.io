import { useEffect, useRef, useState } from 'react';
import {
  Code2,
  Brain,
  Database,
  BarChart3,
  Cloud,
  Wrench,
  Server,
  Workflow,
} from 'lucide-react';

interface SkillCategory {
  name: string;
  icon: React.ElementType;
  skills: string[];
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Programming',
    icon: Code2,
    skills: ['Python', 'R', 'SQL', 'Julia'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'ML / DL',
    icon: Brain,
    skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'Data Processing',
    icon: Database,
    skills: ['Pandas', 'NumPy', 'Spark', 'Dask'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    name: 'Visualization',
    icon: BarChart3,
    skills: ['Matplotlib', 'Seaborn', 'Plotly', 'Tableau'],
    color: 'from-orange-500 to-red-500',
  },
  {
    name: 'Cloud',
    icon: Cloud,
    skills: ['AWS', 'GCP', 'Azure', 'Docker'],
    color: 'from-sky-500 to-blue-500',
  },
  {
    name: 'Tools',
    icon: Wrench,
    skills: ['Git', 'Jupyter', 'VS Code', 'Linux'],
    color: 'from-zinc-500 to-slate-500',
  },
  {
    name: 'Databases',
    icon: Server,
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'BigQuery'],
    color: 'from-indigo-500 to-violet-500',
  },
  {
    name: 'MLOps',
    icon: Workflow,
    skills: ['MLflow', 'Kubeflow', 'Airflow', 'FastAPI'],
    color: 'from-teal-500 to-cyan-500',
  },
];

function SkillCard({
  category,
  index,
  isVisible,
}: {
  category: SkillCategory;
  index: number;
  isVisible: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group transition-all duration-500 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 75}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`glass rounded-xl p-6 border transition-all duration-300 h-full ${
          isHovered
            ? 'border-zinc-600 scale-[1.02]'
            : 'border-zinc-800'
        }`}
      >
        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} p-0.5 mb-4 transition-transform duration-300 ${
            isHovered ? 'scale-110' : ''
          }`}
        >
          <div className="w-full h-full bg-zinc-900 rounded-[10px] flex items-center justify-center">
            <category.icon size={22} className="text-white" />
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white mb-3">
          {category.name}
        </h3>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill, skillIndex) => (
            <span
              key={skillIndex}
              className="text-xs px-2.5 py-1 bg-zinc-800 text-zinc-400 rounded-full hover:bg-zinc-700 hover:text-zinc-300 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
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
      id="skills"
      ref={sectionRef}
      className="py-24 bg-zinc-950 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Tech Stack
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-6">
            Tools and technologies I use to transform data into insights. Always
            learning and exploring new tools to stay at the forefront of data
            science.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.name}
              category={category}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Bottom Note */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-zinc-500 text-sm">
            And many more tools in my toolkit. Always eager to learn new
            technologies!
          </p>
        </div>
      </div>
    </section>
  );
}
