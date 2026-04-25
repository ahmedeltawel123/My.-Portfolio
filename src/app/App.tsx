import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Github, Linkedin, Mail, ExternalLink, Code2, Sparkles } from 'lucide-react';
import profileImg from '../imports/1766010566518.jpeg';
import project1 from '../imports/Screenshot_2025-06-04_035450.png';
import project2 from '../imports/Screenshot_2025-06-04_035549.png';
import project3 from '../imports/Screenshot_2025-06-04_035821.png';
import project4 from '../imports/Screenshot_2025-10-15_233822.png';
import project5 from '../imports/Screenshot_2026-03-04_231313.png';
import project6 from '../imports/Screenshot_2025-06-04_035751.png';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <FloatingParticles />
      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />
      <div id="home"><Home /></div>
      <div id="about"><About /></div>
      <div id="skills"><Skills /></div>
      <div id="projects"><Projects /></div>
      <div id="contact"><Contact /></div>
    </div>
  );
}

function FloatingParticles() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: Math.random() * 0.5,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: Math.random() * 20 + 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

function Navigation({ activeSection, scrollToSection }: { activeSection: string; scrollToSection: (section: string) => void }) {
  const sections = ['Home', 'About', 'Skills', 'Projects', 'Contact'];
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 100], ['rgba(0,0,0,0)', 'rgba(0,0,0,0.95)']);

  return (
    <motion.nav
      style={{ backgroundColor: navBg }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-white/10"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 text-lg lg:text-xl font-bold tracking-wider cursor-pointer"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-6 h-6 lg:w-8 lg:h-8 rounded-lg bg-white flex items-center justify-center"
              >
                <Code2 className="w-4 h-4 lg:w-5 lg:h-5 text-black" />
              </motion.div>
              <span className="text-white font-[Aclonica]">PROFILE</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/10"
          >
            {sections.map((section, index) => (
              <motion.button
                key={section}
                onClick={() => scrollToSection(section.toLowerCase())}
                className="relative px-4 lg:px-6 py-2 rounded-full text-xs lg:text-sm tracking-wide transition-colors"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {activeSection === section.toLowerCase() && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute inset-0 bg-white rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 ${ activeSection === section.toLowerCase() ? 'text-black font-semibold' : 'text-white/60' } font-[Acme]`}>
                  {section}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.nav>
  );
}

function Home() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative">
      {showWelcome && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex items-center justify-center z-50 bg-black"
        >
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white font-[Aclonica] text-center px-6"
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{
              rotateX: 0,
              opacity: 1,
              textShadow: [
                '0 0 20px rgba(255,255,255,0.5)',
                '0 0 60px rgba(255,255,255,0.8)',
                '0 0 20px rgba(255,255,255,0.5)',
              ]
            }}
            transition={{
              duration: 1,
              textShadow: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            }}
            style={{
              transformStyle: 'preserve-3d',
              transform: 'translateZ(100px)',
              letterSpacing: '0.1em',
            }}
          >
            Welcome to my portfolio
          </motion.h1>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showWelcome ? 0 : 1 }}
        transition={{ duration: 1, delay: showWelcome ? 0 : 0.5 }}
        className="container mx-auto relative z-10"
      >
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: showWelcome ? 0 : 1, x: showWelcome ? -100 : 0 }}
            transition={{ duration: 0.6, delay: 3.2 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: showWelcome ? 0 : 1, scale: showWelcome ? 0 : 1 }}
              transition={{ delay: 3.2 }}
              className="flex items-center gap-2 mb-6"
            >

              <span className="text-white/80 font-medium font-[Aclonica]">Welcome to my portfolio</span>
            </motion.div>
            <motion.h1
              className="font-bold mb-4 text-white text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-[42dot_Sans]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: showWelcome ? 0 : 1, y: showWelcome ? 30 : 0 }}
              transition={{ delay: 3.3 }}
            >I am Ahmed Mohamed</motion.h1>
            <motion.p
              className="text-lg sm:text-xl md:text-2xl text-white/70 mb-8 font-[Aclonica]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: showWelcome ? 0 : 1, y: showWelcome ? 30 : 0 }}
              transition={{ delay: 3.4 }}
            >
              Web Developer
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: showWelcome ? 0 : 1, y: showWelcome ? 30 : 0 }}
              transition={{ delay: 3.5 }}
            >
              
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 255, 255, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-black rounded-lg font-semibold hover:bg-white/90 transition-all text-center font-[Acme]"
              > Get in Touch
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/30 rounded-lg font-medium hover:border-white hover:bg-white/10 transition-all text-center font-[Acme] text-[16px]"
              >
                View Work
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
            animate={{
              opacity: showWelcome ? 0 : 1,
              scale: showWelcome ? 0.5 : 1,
              rotateY: showWelcome ? 90 : 0
            }}
            transition={{ duration: 0.8, delay: 3.3 }}
            className="flex justify-center"
          >
            <ProfileImage />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function ProfileImage() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateY(((x - centerX) / centerX) * 25);
    setRotateX(((centerY - y) / centerY) * 25);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative perspective-1000"
    >
      <motion.div
        animate={{
          rotateX,
          rotateY,
          rotateZ: rotateX * 0.5,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateX * 0.5}deg)`,
        }}
      >
        <motion.div
          className="absolute -inset-8 bg-white rounded-3xl opacity-30 blur-3xl"
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transform: 'translateZ(-80px)' }}
        />
        <motion.img
          src={profileImg}
          alt="Ahmed Mohamed"
          className="w-full h-full object-cover relative z-10 shadow-2xl"
          style={{ transform: 'translateZ(50px)' }}
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-20"
          style={{ transform: 'translateZ(60px)' }}
        />
        <motion.div
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 via-transparent to-transparent z-30"
          animate={{
            opacity: [0.3, 0.6, 0.3],
            x: [-50, 50, -50],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transform: 'translateZ(70px)' }}
        />
      </motion.div>
    </div>
  );
}

function About() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white"
            whileInView={{ scale: [0.9, 1] }}
            viewport={{ once: false }}
          >
            About Me
          </motion.h2>
          <motion.div
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12 relative overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 space-y-6 text-lg text-white/80 leading-relaxed">
              <p className="font-[Aclonica]">
                I'm Ahmed Mohamed, a passionate Front-End Developer who loves building modern,
                user-friendly web interfaces. I enjoy creating clean and responsive designs that
                combine simplicity with functionality, using technologies like HTML, CSS, JavaScript,
                and React.
              </p>
              <p className="font-[Aclonica]">
                I'm always eager to learn new tools and improve my skills through hands-on projects
                and continuous practice. My goal is to be part of a creative team that builds meaningful
                digital experiences and delivers real value to users.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  const skillsData = [
    {
      category: 'Frontend',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML/CSS', 'JavaScript'],
    },
    {
      category: 'Tools & Others',
      skills: ['Git', 'Docker', 'AWS', 'Figma', 'REST APIs', 'GraphQL'],
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white"
            whileInView={{ scale: [0.9, 1] }}
            viewport={{ once: false }}
          >
            Skills
          </motion.h2>
          <p className="text-white/60 mb-16 text-lg md:text-xl">Technologies and tools I work with</p>

          <div className="grid md:grid-cols-2 gap-8">
            {skillsData.map((category, index) => (
              <SkillCard key={index} category={category} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SkillCard({ category, index }: { category: any; index: number }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateY(((x - centerX) / centerX) * 10);
    setRotateX(((centerY - y) / centerY) * 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000"
    >
      <motion.div
        animate={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 relative overflow-hidden group"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
      >
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        <h3 className="text-2xl md:text-3xl font-bold mb-8 relative z-10 text-white font-[Aclonica]">{category.category}</h3>
        <div className="flex flex-wrap gap-2 md:gap-3 relative z-10">
          {category.skills.map((skill: string, i: number) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.2 + i * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="px-4 py-2 md:px-5 md:py-3 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 hover:border-white hover:shadow-lg transition-all cursor-default font-normal text-sm md:text-base font-[Acme]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function Projects() {
  const projects = [
    {
      title: 'DevFolio',
      description: 'A modern portfolio website with clean design and smooth animations',
      image: project1,
      tech: ['React', 'TypeScript', 'Tailwind CSS'],
      link: 'https://ahmedeltawel123.github.io/DevFolio/',
    },
    {
      title: 'Mealify',
      description: 'Food ordering platform with intuitive user interface',
      image: project2,
      tech: ['Next.js', 'React', 'CSS'],
      link: 'https://ahmedeltawel123.github.io/Mealify./',
    },
    {
      title: 'Weather App',
      description: 'Real-time weather application with location-based forecasts',
      image: project3,
      tech: ['React', 'REST API', 'JavaScript'],
      link: 'https://ahmedeltawel123.github.io/weather/',
    },
    {
      title: 'E-commerce Store',
      description: 'Full-featured online store with shopping cart functionality',
      image: project4,
      tech: ['React', 'Tailwind CSS', 'JavaScript'],
      link: 'https://fakhereldin.com/ar/?fbclid=IwZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAEedi1r-R9WqWbLpx5-vvXfomhi7YqewUrakGcmjXB-PqsTDjI0yrPmdtcbm8Q_aem_KJ3ARzCQ4pBgKTo1Q2ZiHA',
    },
    {
      title: 'Developer Portfolio',
      description: 'Professional portfolio website with stunning mountain background',
      image: project5,
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://ahmedeltawel123.github.io/DANIELS/',
    },
    {
      title: 'Smart Login System',
      description: 'Secure authentication system with modern UI design',
      image: project6,
      tech: ['React', 'Node.js', 'Authentication'],
      link: 'https://ahmedeltawel123.github.io/login/index.html?fbclid=IwY2xjawRZAhBleHRuA2FlbQIxMQBzcnRjBmFwcF9pZAwzNTA2ODU1MzE3MjgAAR7jEQYmgpodjUQmdEiN6SXolRwFHXjrlijfze_Lduqz_NLh4H3Ket7xn1GO-w_aem_6agnltEsGSd9s7zPL7mfPQ',
    },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 text-white"
            whileInView={{ scale: [0.9, 1] }}
            viewport={{ once: false }}
          >
            Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateY(((x - centerX) / centerX) * 12);
    setRotateX(((centerY - y) / centerY) * 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group perspective-1000"
    >
      <motion.div
        animate={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all relative"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
      >
        <motion.div
          className="absolute -inset-1 bg-white rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity"
          style={{ transform: 'translateZ(-20px)' }}
        />
        <div className="relative overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-48 md:h-64 object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60" />
          <motion.div
            className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
          >
            <ExternalLink className="w-12 h-12 text-white" />
          </motion.div>
        </div>
        <div className="p-4 md:p-6 relative" style={{ transform: 'translateZ(30px)' }}>
          <h3 className="text-xl md:text-2xl font-bold mb-2 font-[Aclonica]">{project.title}</h3>
          <p className="text-sm md:text-base text-white/60 mb-4 font-[Alexandria]">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech: string, i: number) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-sm hover:bg-white/20 transition-all font-[Acme]"
              >
                {tech}
              </motion.span>
            ))}
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-sm hover:bg-white/20 transition-all font-[ABeeZee] text-[#ffffff]"
            >
              View Live
              <ExternalLink className="w-3 h-3" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Contact() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white"
            whileInView={{ scale: [0.9, 1] }}
            viewport={{ once: false }}
          >
            Get in Touch
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-white/70 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 0.2 }}
          >
            Feel free to reach out for collaborations or just a friendly hello
          </motion.p>

          <motion.div
            className="flex justify-center gap-4 md:gap-6 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.4 }}
          >
            <SocialLink
              icon={<Github className="w-6 h-6" />}
              href="https://github.com/ahmedeltawel123"
              label="GitHub"
            />
            <SocialLink
              icon={<Linkedin className="w-6 h-6" />}
              href="https://www.linkedin.com/in/ahmed-eltweel-379312293?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              label="LinkedIn"
            />
            <SocialLink
              icon={<Mail className="w-6 h-6" />}
              href="mailto:engahmedeltweel@gmail.com"
              label="Email"
            />
          </motion.div>

          <motion.a
            href="https://wa.me/201067166320"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255, 255, 255, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 md:px-10 py-4 md:py-5 bg-white text-black rounded-lg font-semibold text-base md:text-lg hover:bg-white/90 transition-all"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.6 }}
          >
            Send Message
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function SocialLink({ icon, href, label }: { icon: React.ReactNode; href: string; label: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.2, y: -10, rotateY: 180 }}
      whileTap={{ scale: 0.9 }}
      className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center border-2 border-white/30 rounded-xl hover:bg-white hover:border-white transition-all relative overflow-hidden group"
      aria-label={label}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="relative z-10 group-hover:text-black transition-colors scale-75 md:scale-100">{icon}</div>
    </motion.a>
  );
}
