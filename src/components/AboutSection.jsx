import { Warehouse, Move3d, Factory } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Us</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              “To engineer timeless structures that harmonize innovation,
              sustainability, and elegance — shaping a stronger and smarter
              future.”
            </h3>
            <p className="text-muted-foreground">
              Mcube Civil Solutions is a multidisciplinary engineering and
              design firm built on the foundation of innovation, precision, and
              sustainability. Founded and led by Ms. Mohammadi Afshan, a
              distinguished Civil Engineer with over 7 years of professional
              experience, the firm specializes in structural design,
              architectural planning, and construction consultancy. Ms. Afshan
              holds an M.Tech in Structural Engineering from Visvesvaraya
              Technological University (VTU) and has successfully delivered a
              diverse portfolio of residential, commercial, and industrial
              projects. Her approach integrates aesthetic creativity with
              engineering accuracy, ensuring every design is both visually
              inspiring and structurally sound.
            </p>
            <p className="text-muted-foreground">
              At Mcube Civil Solutions, we believe that every structure tells a
              story — of the people who build it and those who inhabit it. Our
              mission is to create sustainable, functional, and enduring spaces
              that reflect innovation, reliability, and purpose. With a focus on
              client satisfaction, advanced design tools, and modern engineering
              methodologies, Mcube Civil Solutions continues to redefine
              construction excellence — one project at a time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>
              <a
                href=""
                className="px-6 py-2 rounded-full border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download Magzine
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Factory className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    {' '}
                    Structural Design & Analysis
                  </h4>
                  <p className="text-muted-foreground">
                    Delivering safe, efficient, and optimized structural systems
                    tailored to project requirements and codes.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Move3d className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Architectural Planning & 3D Visualization
                  </h4>
                  <p className="text-muted-foreground">
                    Transforming ideas into detailed, functional, and visually
                    striking architectural concepts with realistic 3D renders.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Warehouse className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Residential, Commercial & Industrial Projects
                  </h4>
                  <p className="text-muted-foreground">
                    Designing and executing versatile projects that balance
                    functionality, aesthetics, and long-term durability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
