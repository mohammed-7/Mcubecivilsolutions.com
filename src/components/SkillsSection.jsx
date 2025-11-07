import { useState } from 'react';
import { cn } from '@/lib/utils';

const skills = [
  // Core Engineering Skills
  { name: 'Structural Design & Analysis', level: 95, category: 'core' },
  { name: 'Architectural Design & Planning', level: 90, category: 'core' },
  { name: 'RCC & Steel Detailing', level: 92, category: 'core' },
  { name: 'AutoCAD Drafting', level: 98, category: 'core' },
  { name: 'Construction Drawing & Documentation', level: 90, category: 'core' },
  {
    name: 'Quantity Estimation & BOQ Preparation',
    level: 88,
    category: 'core',
  },
  {
    name: 'Building Code Compliance (IS Codes, NBC)',
    level: 85,
    category: 'core',
  },
  {
    name: 'Foundation & Structural Stability Design',
    level: 87,
    category: 'core',
  },
  { name: 'Site Execution & Supervision', level: 80, category: 'core' },
  {
    name: 'Project Coordination & Team Management',
    level: 82,
    category: 'core',
  },

  // software
  { name: 'AutoCAD', level: 98, category: 'software' },
  { name: 'STAAD.Pro', level: 90, category: 'software' },
  { name: 'ETABS', level: 88, category: 'software' },
  { name: 'Revit Architecture', level: 85, category: 'software' },
  { name: 'SketchUp', level: 80, category: 'software' },
  { name: '3ds Max / Lumion', level: 82, category: 'software' },
  { name: 'MS Excel / MS Project', level: 87, category: 'software' },
  { name: 'SAP2000 / SAFE', level: 83, category: 'software' },
  { name: 'Photoshop', level: 70, category: 'software' },

  // advanced
  {
    name: 'Structural Optimization & Value Engineering',
    level: 90,
    category: 'advanced',
  },
  { name: 'Seismic & Wind Load Analysis', level: 85, category: 'advanced' },
  {
    name: 'BIM (Building Information Modelling) Integration',
    level: 80,
    category: 'advanced',
  },
  {
    name: 'Advanced RCC and Steel Connection Design',
    level: 88,
    category: 'advanced',
  },
  {
    name: 'Sustainable Design & Green Building Concepts',
    level: 82,
    category: 'advanced',
  },
  {
    name: 'Structural Retrofitting & Rehabilitation',
    level: 84,
    category: 'advanced',
  },
  {
    name: 'Cost-Efficient Design Methodologies',
    level: 86,
    category: 'advanced',
  },
  {
    name: 'Interdisciplinary Coordination (Architectural + MEP)',
    level: 80,
    category: 'advanced',
  },
  {
    name: 'Quality Assurance & Safety Management',
    level: 83,
    category: 'advanced',
  },
  {
    name: 'Project Lifecycle Planning (Concept to Completion)',
    level: 87,
    category: 'advanced',
  },

  // professionalskills
  {
    name: 'Attention to Detail & Design Precision',
    level: 95,
    category: 'soft',
  },
  {
    name: 'Strong Analytical and Problem-Solving Skills',
    level: 90,
    category: 'soft',
  },
  {
    name: 'Client Communication & Requirement Analysis',
    level: 88,
    category: 'soft',
  },
  { name: 'Leadership & Team Management', level: 85, category: 'soft' },
  {
    name: 'Adaptability to New Design Technologies',
    level: 87,
    category: 'soft',
  },
  { name: 'Strategic Planning & Decision Making', level: 86, category: 'soft' },
  { name: 'Commitment to Deadlines & Quality', level: 95, category: 'soft' },
];

const categories = ['all', 'core', 'software', 'advanced', 'soft'];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  // for filtering categories
  const filteredSkills = skills.filter(
    (skill) => activeCategory === 'all' || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-5 py-2 rounded-full transition-colors duration-300 capitalize',
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary/70 text-forefround hover:bd-secondary'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg"> {skill.name} </h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + '%' }}
                />
              </div>

              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
