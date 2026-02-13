import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
}

const projects: Project[] = [
  {
    title: 'Customer Churn Predictor',
    description:
      'Built a machine learning model to predict customer churn with 94% accuracy. Used Random Forest and XGBoost algorithms, implemented feature engineering, and created an interactive dashboard for business stakeholders.',
    image: '/project-churn.jpg',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    title: 'Stock Price Forecasting',
    description:
      'Developed an LSTM neural network to predict stock prices using historical data. Implemented time series analysis, technical indicators, and backtesting framework to evaluate model performance.',
    image: '/project-stock.jpg',
    tags: ['TensorFlow', 'Keras', 'Pandas', 'Matplotlib'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    title: 'Sentiment Analysis API',
    description:
      'Created a REST API that analyzes sentiment of social media posts in real-time. Used NLP techniques with BERT transformer model, deployed on AWS Lambda with serverless architecture.',
    image: '/project-sentiment.jpg',
    tags: ['NLP', 'BERT', 'FastAPI', 'AWS'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    title: 'COVID-19 Data Dashboard',
    description:
      'Built an interactive dashboard tracking COVID-19 statistics globally. Features include time series visualizations, geographic heatmaps, and predictive modeling for case forecasting.',
    image: '/project-covid.jpg',
    tags: ['Plotly', 'Dash', 'Python', 'APIs'],
    githubUrl: '#',
    demoUrl: '#',
  },
];

function ProjectCard({
  project,
  index,
  isVisible,
}: {
  project: Project;
  index: number;
  isVisible: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group relative transition-all duration-700 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`glass rounded-2xl overflow-hidden border transition-all duration-300 ${
          isHovered
            ? 'border-blue-500/50 shadow-lg shadow-blue-500/10'
            : 'border-zinc-800'
        }`}
      >
        {/* Image */}
        <div className="relative h-48 sm:h-56 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isHovered ? 'scale-105' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tags.map((tag, tagIndex) => (
              <Badge
                key={tagIndex}
                variant="secondary"
                className="bg-zinc-800 text-zinc-300 hover:bg-zinc-700 text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white"
              asChild
            >
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github size={16} className="mr-2" />
                Code
              </a>
            </Button>
            <Button
              size="sm"
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
              asChild
            >
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} className="mr-2" />
                Demo
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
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
      id="projects"
      ref={sectionRef}
      className="py-24 bg-black relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-6">
            A selection of my recent data science projects. Each project
            demonstrates different aspects of my skills in machine learning,
            data analysis, and visualization.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* View All Link */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group"
          >
            View all projects on GitHub
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
