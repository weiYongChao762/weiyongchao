import { motion } from "motion/react";
import { 
  Github, 
  Twitter, 
  Linkedin, 
  ExternalLink, 
  ChevronDown,
  Code2,
  Palette,
  Zap,
  Cpu
} from "lucide-react";
import { cn } from "./lib/utils";
import { useState, useEffect, useRef } from "react";
import LiquidEther from "./components/LiquidEther";
import CurvedLoop from "./components/CurvedLoop";
import CircularGallery from "./components/CircularGallery";
import Masonry from "./components/Masonry";
import { gsap } from "gsap";

const sections = [
  { id: "hero", title: "Home" },
  { id: "about", title: "About" },
  { id: "projects", title: "Projects" },
  { id: "gallery", title: "Gallery" }
];

const projectItems = [
  { image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop", text: "Digital Strategy" },
  { image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop", text: "UI Design" },
  { image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", text: "Abstract Forms" },
  { image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop", text: "System Architecture" },
  { image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop", text: "Motion Study" },
  { image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop", text: "Tech Heritage" },
  { image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop", text: "Gradient Flow" },
  { image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop", text: "Minimal Space" },
  { image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=800&auto=format&fit=crop", text: "Art Direction" },
  { image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=800&auto=format&fit=crop", text: "Product Design" },
  { image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop", text: "Visual Narrative" },
  { image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop", text: "Landscape Design" }
];

const masonryItems = [
  { id: 1, img: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=800&auto=format&fit=crop", height: 600 },
  { id: 2, img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop", height: 800 },
  { id: 3, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop", height: 700 },
  { id: 4, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop", height: 900 },
  { id: 5, img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", height: 650 },
  { id: 6, img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop", height: 750 },
  { id: 7, img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop", height: 850 },
  { id: 8, img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop", height: 600 },
  { id: 9, img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop", height: 700 },
  { id: 10, img: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop", height: 800 },
  { id: 11, img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop", height: 650 },
  { id: 12, img: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=800&auto=format&fit=crop", height: 750 },
  { id: 13, img: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=800&auto=format&fit=crop", height: 800 },
  { id: 14, img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop", height: 600 },
  { id: 15, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop", height: 900 },
  { id: 16, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop", height: 700 },
  { id: 17, img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", height: 850 },
  { id: 18, img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop", height: 600 },
  { id: 19, img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop", height: 750 },
  { id: 20, img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop", height: 800 }
];

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isHovered, setIsHovered] = useState(false);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rotationTween = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll(".snap-section").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Rotation animation with GSAP for better performance
  const startRotation = () => {
    if (!containerRef.current) return;
    
    rotationTween.current = gsap.to(containerRef.current, {
      rotateY: "-=360",
      duration: 30,
      repeat: -1,
      ease: "none"
    });
  };

  useEffect(() => {
    startRotation();
    return () => {
      rotationTween.current?.kill();
    };
  }, []);

  useEffect(() => {
    if (rotationTween.current) {
      if (isHovered || selectedCard !== null) {
        rotationTween.current.pause();
      } else {
        rotationTween.current.play();
      }
    }
  }, [isHovered, selectedCard]);

  const handleCardClick = (id: number, angle: number) => {
    if (selectedCard !== null) return;
    
    setSelectedCard(id);
    
    // Stop the idle rotation
    rotationTween.current?.pause();
    
    // Current rotation of the container
    const currentRotation = gsap.getProperty(containerRef.current, "rotateY") as number;
    
    // Calculate target rotation to bring the clicked card to the front (0 degrees)
    // We find the nearest multiple of 360 to avoid long spins
    const targetRotation = Math.round(currentRotation / 360) * 360 - angle;
    
    gsap.to(containerRef.current, {
      rotateY: targetRotation,
      duration: 1.2,
      ease: "power3.out"
    });
    
    setTimeout(() => {
      setSelectedCard(null);
      // When selectedCard becomes null, the useEffect will resume the rotation
    }, 4000);
  };

  return (
    <div className="relative h-screen bg-black text-white font-sans overflow-hidden">
      {/* Background Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        <LiquidEther 
          colors={['#5227FF', '#FF9FFC', '#B19EEF']}
          mouseForce={2}
          cursorSize={80}
          autoDemo={true}
        />
      </div>

      {/* Navigation Dots */}
      <nav className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" })}
            className={cn(
              "w-3 h-3 rounded-full border-2 border-white/20 transition-all duration-300",
              activeSection === section.id ? "bg-white border-white scale-125" : "hover:border-white/50"
            )}
            aria-label={`Scroll to ${section.title}`}
          />
        ))}
      </nav>

      <main className="snap-container h-full w-full">
        {/* Section 1: Hero (3D Gallery) */}
        <section id="hero" className="snap-section relative flex items-center justify-center px-6 overflow-hidden bg-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.02)_0%,transparent_80%)]" />
          
          {/* 3D Gallery Container */}
          <div className="relative w-full max-w-6xl h-[700px] flex items-center justify-center perspective-2000">
            {/* Center Text */}
            <div className="absolute z-10 text-center pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ 
                  opacity: selectedCard !== null ? 0 : 1, 
                  scale: selectedCard !== null ? 0.8 : 1,
                  y: selectedCard !== null ? -20 : 0 
                }}
                transition={{ duration: 0.6, ease: "circOut" }}
              >
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white/90 max-w-lg mx-auto leading-tight tracking-tighter">
                  小田仙人的个人空间
                </h2>
                <div className="mt-6 w-1.5 h-1.5 bg-white rounded-full mx-auto animate-pulse" />
              </motion.div>
            </div>
 
            {/* Rotating Cards */}
            <div className="relative w-full h-full flex items-center justify-center perspective-2000">
              <div
                ref={containerRef}
                className="relative preserve-3d"
                style={{ width: 0, height: 0 }}
              >
                {[
                  { id: 1, img: "https://picui.ogmua.cn/s1/2026/04/04/69d04717bfcbe.webp", angle: 0 },
                  { id: 2, img: "https://picui.ogmua.cn/s1/2026/04/04/69d04717bfcbe.webp", angle: 90 },
                  { id: 3, img: "https://picui.ogmua.cn/s1/2026/04/04/69d04717bfcbe.webp", angle: 180 },
                  { id: 4, img: "https://picui.ogmua.cn/s1/2026/04/04/69d04717bfcbe.webp", angle: 270 },
                ].map((card) => (
                  <div
                    key={card.id}
                    className="absolute transition-all duration-700 ease-out"
                    style={{
                      width: 350,
                      height: 480,
                      left: -175,
                      top: -240,
                      transform: `rotateY(${card.angle}deg) translateZ(500px)`,
                      transformStyle: "preserve-3d",
                      zIndex: selectedCard === card.id ? 100 : 1
                    }}
                  >
                    <motion.div
                      className="w-full h-full rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md cursor-pointer group relative"
                      onMouseEnter={() => setIsHovered(true)}
                      onMouseLeave={() => setIsHovered(false)}
                      onClick={() => handleCardClick(card.id, card.angle)}
                      animate={selectedCard === card.id ? {
                        scale: 1.4,
                        z: 200,
                        transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
                      } : {
                        scale: 1,
                        z: 0
                      }}
                    >
                      <img 
                        src={card.img} 
                        alt={`Health ${card.id}`}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="absolute bottom-10 left-10 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-6 group-hover:translate-y-0">
                        <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold tracking-widest uppercase mb-3 border border-white/10">
                          Module 0{card.id}
                        </span>
                        <h3 className="text-2xl font-bold tracking-tight">Advanced Analytics</h3>
                        <p className="text-sm text-white/50 mt-2 max-w-[200px]">Real-time health monitoring and social integration.</p>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/10"
          >
            <ChevronDown size={32} />
          </motion.div>
        </section>

        {/* Section 2: About (Prototype Design) */}
        <section id="about" className="snap-section relative flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
          <div className="max-w-4xl w-full text-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              {/* Profile Picture */}
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white/10 mb-6 shadow-[0_0_50px_rgba(255,255,255,0.05)]">
                <img 
                  src="https://ais-dev-x6e3mueof2yz6qs2ba5ngy-198807140967.us-west1.run.app/api/attachments/630b4a49-9828-4448-9844-307f5979685b" 
                  alt="小田仙人"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Name */}
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">小田仙人</h2>

              {/* Description */}
              <p className="text-sm md:text-base text-white/60 max-w-xl mx-auto leading-relaxed mb-10">
                现抖音视觉设计师专家。曾服务于：快手、百度等互联网公司，曾担任S级项目-甄嬛联名礼物玩法的设计主S以及完成了S级项目传说商店荣誉出口板块的设计工作，负责了宫格PK赏金赛，拾光成芒等项目。
              </p>
            </motion.div>
          </div>

          {/* Curved Loop Text */}
          <div className="absolute bottom-40 left-0 w-full h-[200px] pointer-events-none">
            <CurvedLoop 
              marqueeText="视觉设计 UI设计 动效 AIGC 项目管理 手绘"
              speed={1.5}
              curveAmount={150}
              className="text-4xl md:text-7xl font-display font-black text-white/5 uppercase tracking-tighter"
            />
          </div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/10"
          >
            <ChevronDown size={32} />
          </motion.div>
        </section>

        {/* Section 3: Projects (Works Gallery) */}
        <section id="projects" className="snap-section relative flex flex-col items-center justify-center bg-black overflow-hidden">
          <div className="absolute top-20 left-0 w-full text-center z-10 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-2">Selected Works</h2>
              <p className="text-white/30 text-sm md:text-base tracking-widest uppercase">Drag or scroll to explore</p>
            </motion.div>
          </div>

          <div className="w-full h-full flex items-center justify-center">
            <CircularGallery 
              items={projectItems} 
              bend={3} 
              textColor="#ffffff" 
              borderRadius={0.05}
              scrollSpeed={3}
              itemWidth={400}
              itemHeight={600}
            />
          </div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/10"
          >
            <ChevronDown size={32} />
          </motion.div>
        </section>

        {/* Section 4: Gallery (Masonry Waterfall) */}
        <section id="gallery" className="relative flex flex-col items-center justify-center bg-black py-20 px-6 min-h-screen snap-start">
          <div className="max-w-7xl w-full flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-4">Visual Collection</h2>
              <p className="text-white/40 max-w-md">A curated selection of visual experiments, photography, and design studies.</p>
            </motion.div>

            <div className="w-full">
              <Masonry 
                items={masonryItems}
                animateFrom="bottom"
                stagger={0.03}
                scaleOnHover={true}
                hoverScale={1.05}
              />
            </div>
          </div>
          
          <footer className="mt-32 w-full max-w-7xl flex justify-between items-center text-white/20 text-xs uppercase tracking-widest border-t border-white/5 pt-10">
            <p>© 2026 Portfolio</p>
            <p>Built with Passion</p>
          </footer>
        </section>
      </main>
    </div>
  );
}
