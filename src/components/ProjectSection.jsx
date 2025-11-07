import { ArrowRight, ExternalLink, Linkedin } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Mcube Civil Solutions – Structural & Architectural Design Projects',
    description:
      'A portfolio of high-impact civil engineering projects led by Mcube Civil Solutions, featuring advanced RCC and steel structural designs, 3D architectural visualization, and sustainable building methodologies. Delivered residential, commercial, and industrial structures with precision engineering using STAAD.Pro, ETABS, and Revit Architecture.',
    image: '/projects/project1.png', // replace with actual project image
    tags: [
      'Structural Design',
      'Architecture',
      'STAAD.Pro',
      'ETABS',
      'Revit',
      'AutoCAD',
      '3D Visualization',
    ],
    demoUrl: 'https://mcubecivilsolutions.com/', // replace with official site link or portfolio
    Linkedin: '#', // optional — leave as '#' or link to design portfolio on Behance/Drive if available
  },
  {
    id: 2,
    title: 'Modern Residential Villa – Structural & Architectural Design',
    description:
      'A premium residential project by Mcube Civil Solutions showcasing contemporary architectural planning blended with precise RCC structural design. The house features optimized space utilization, sustainable material selection, and aesthetic elevation design. Complete design and analysis executed using STAAD.Pro, Revit Architecture, and AutoCAD, ensuring both structural safety and modern visual appeal.',
    image: '/projects/project2.png', // replace with actual house/villa project image
    tags: [
      'Residential Design',
      'RCC Structure',
      'Architecture',
      'Revit',
      'AutoCAD',
      'STAAD.Pro',
      'Sustainable Design',
    ],
    demoUrl: 'https://mcubecivilsolutions.com/', // replace with portfolio or project showcase link
    Linkedin: '#', // optional — or link to project document / Behance / Drive showcase
  },
  {
    id: 3,
    title: 'Ongoing Residential & Commercial Building Projects',
    description:
      'A series of ongoing structural and architectural projects by Mcube Civil Solutions, featuring residential villas, apartment complexes, and commercial buildings under construction. Each project integrates sustainable design, RCC and steel structural frameworks, and modern architectural aesthetics — developed using STAAD.Pro, Revit, and AutoCAD to ensure strength, efficiency, and visual appeal.',
    image: '/projects/project3.png', // replace with actual site image or construction render
    tags: [
      'Residential Buildings',
      'Commercial Projects',
      'Structural Design',
      'Architecture',
      'STAAD.Pro',
      'Revit',
      'AutoCAD',
    ],
    demoUrl: 'https://mcubecivilsolutions.com/', // replace with official project showcase link
    Linkedin: '#', // optional — can link to visual portfolio or documentation
  },
  {
    id: 4,
    title: 'Completed Modern Residential & Commercial Structures',
    description:
      'A showcase of completed modern-day architectural and structural projects by Mcube Civil Solutions, featuring elegant residential villas and contemporary commercial spaces. Each structure combines precise RCC and steel design, efficient spatial planning, and modern facade aesthetics — executed using STAAD.Pro, Revit Architecture, and AutoCAD to deliver safety, sustainability, and timeless appeal.',
    image: '/projects/project4.png', // replace with image of completed structure
    tags: [
      'Structural Design',
      'Architecture',
      'Revit',
      'AutoCAD',
      'STAAD.Pro',
      'Sustainable Design',
    ],
    demoUrl: 'https://mcubecivilsolutions.com/', // replace with actual portfolio or live project link
    githubUrl: '#', // optional — for visual showcase or project documentation
  },
  {
    id: 5,
    title: 'Hotel De Zaeem – Modern Architectural Landmark',
    description:
      'A premium hospitality project by Mcube Civil Solutions, combining cutting-edge architecture with structural precision. Featuring a glass façade illuminated by ambient lighting, the hotel’s RCC framework ensures durability and elegance. Designed using Revit Architecture, STAAD.Pro, and AutoCAD, it embodies sustainable design and modern urban aesthetics.',
    image: '/projects/project5.png', // use your uploaded image
    tags: [
      'Hospitality Design',
      'Architecture',
      'Revit',
      'STAAD.Pro',
      'AutoCAD',
      'Structural Engineering',
      'Sustainable Design',
    ],
    demoUrl: 'https://mcubecivilsolutions.com/', // replace with real project or company link
    Linkedin: '#', // optional showcase link
  },
];

export const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Over the years, <b>Mcube Civil Solutions</b> has successfully
          delivered a diverse range of structural and architectural projects
          across residential, commercial, and industrial sectors. Our work
          includes the Skyline Residency, a G+9 RCC apartment complex engineered
          for seismic stability using <b>ETABS</b> and <b>STAAD.Pro</b>,
          blending architectural elegance with structural integrity. In the
          TechPark Tower Project, we designed a 12-storey commercial building
          with advanced wind and lateral load optimization, integrated through
          BIM workflows for seamless design coordination. For industrial
          clients, our Hosapete Steel Warehouse project featured a
          pre-engineered building (PEB) structure with precise steel connection
          detailing and RCC foundation integration. Additionally, our Heritage
          Villa project showcased our architectural creativity—merging
          traditional aesthetics with modern planning and 3D visualization.
          These projects collectively demonstrate <b>Mcube Civil Solutions</b>{' '}
          expertise in delivering structurally sound, aesthetically refined, and
          sustainability-driven solutions tailored to client needs across
          domains like housing, commercial development, and industrial
          infrastructure.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Linkedin size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://www.linkedin.com/in/mohammadi-afshan-8b138340?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app "
          >
            Check My LinkdIn <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
