import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useAnimation, AnimatePresence } from 'framer-motion';
import { Brain, Zap, Workflow, ChevronRight, Sparkles, Cpu, BarChart3, CloudLightning } from 'lucide-react';

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const containerRef = useRef(null);
  const featuresRef = useRef(null);
  
  // Effets de parallaxe
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [1, 0.8, 0.8, 0]);
  
  // Animation des orbes
  const scaleSpring = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  });
  
  const scale = useTransform(scaleSpring, [0, 1], [1, 1.5]);

  // Gestion du sticky scroll pour les features
  const [activeFeature, setActiveFeature] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      if (featuresRef.current) {
        const features = featuresRef.current.children;
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        
        for (let i = 0; i < features.length; i++) {
          const feature = features[i];
          const featureTop = feature.offsetTop;
          const featureBottom = featureTop + feature.offsetHeight;
          
          if (scrollPosition >= featureTop && scrollPosition < featureBottom) {
            setActiveFeature(i);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Model Training",
      description: "Advanced neural network visualization with real-time data flow monitoring. Train smarter models with our proprietary algorithms.",
      color: "from-cyan-400 to-blue-500",
      bgColor: "rgba(6, 182, 212, 0.1)"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "R&D Intelligence",
      description: "Predictive analytics and market insights that give your business a competitive edge in research and development.",
      color: "from-purple-400 to-pink-500",
      bgColor: "rgba(192, 132, 252, 0.1)"
    },
    {
      icon: <Workflow className="w-8 h-8" />,
      title: "Automated Workflows",
      description: "Massive productivity gains through intelligent automation and seamless integration with existing systems.",
      color: "from-green-400 to-emerald-500",
      bgColor: "rgba(52, 211, 153, 0.1)"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden" ref={containerRef}>
      
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-xl border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              RD AI Engine
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#about" className="text-sm text-gray-400 hover:text-white transition-colors">Technology</a>
            <a href="#contact" className="text-sm text-gray-400 hover:text-white transition-colors">Contact</a>
          </div>
          
          <motion.a
            href="/login"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-sm font-semibold flex items-center space-x-2"
          >
            <span>Initialize Access</span>
            <ChevronRight className="w-4 h-4" />
          </motion.a>
        </div>
      </motion.nav>

      {/* Orbes de lumière animés */}
      <motion.div 
        style={{ y: y1, scale }}
        className="fixed top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-400/10 blur-[120px] pointer-events-none"
      />
      
      <motion.div 
        style={{ y: y2 }}
        className="fixed -bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-[100px] pointer-events-none"
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <Sparkles className="w-12 h-12 mx-auto text-cyan-400 mb-4" />
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent">
                The Future of R&D is
              </span>
              <br />
              <motion.span 
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(6, 182, 212, 0.5)",
                    "0 0 40px rgba(6, 182, 212, 0.8)",
                    "0 0 20px rgba(6, 182, 212, 0.5)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
              >
                Cognitive
              </motion.span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
              Scale your intelligence with seamless AI integration. RD AI Engine transforms your research 
              and development process through cognitive automation and predictive analytics.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="space-y-6"
          >
            <motion.a
              href="/login"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                boxShadow: [
                  "0 0 20px rgba(6, 182, 212, 0.3)",
                  "0 0 40px rgba(6, 182, 212, 0.6)",
                  "0 0 20px rgba(6, 182, 212, 0.3)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center px-12 py-5 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 text-lg font-bold space-x-3 relative overflow-hidden group"
            >
              <span className="relative z-10">Initialize Access</span>
              <ChevronRight className="w-5 h-5 relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.a>
            
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>AI-Powered Analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span>Real-time Processing</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Ligne d'animation neurones */}
        <motion.div 
          animate={{ 
            pathLength: [0, 1, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
        />
      </section>

      {/* Features Scroll Section */}
      <section id="features" className="relative min-h-[300vh]" ref={featuresRef}>
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="absolute inset-0">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={false}
                animate={{ 
                  opacity: activeFeature === index ? 1 : 0,
                  scale: activeFeature === index ? 1 : 0.8,
                  filter: activeFeature === index ? 'blur(0px)' : 'blur(20px)'
                }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 flex items-center justify-center px-6"
                style={{ 
                  backgroundColor: feature.bgColor,
                  backdropFilter: 'blur(20px)'
                }}
              >
                <div className="max-w-4xl mx-auto text-center">
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                      scale: { duration: 3, repeat: Infinity }
                    }}
                    className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center mb-8`}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  <h2 className="text-5xl font-bold mb-6">
                    <span className={`bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                      {feature.title}
                    </span>
                  </h2>
                  
                  <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
                    {feature.description}
                  </p>
                  
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: activeFeature === index ? '200px' : '0px' }}
                    transition={{ duration: 1 }}
                    className="h-1 mx-auto bg-gradient-to-r from-transparent via-current to-transparent"
                  />
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Points de navigation */}
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2 space-y-4">
            {features.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  const element = featuresRef.current.children[index];
                  window.scrollTo({
                    top: element.offsetTop,
                    behavior: 'smooth'
                  });
                }}
                className="block"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className="relative">
                  <motion.div
                    animate={{ 
                      scale: activeFeature === index ? 1.5 : 1,
                      backgroundColor: activeFeature === index ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.2)'
                    }}
                    className="w-3 h-3 rounded-full transition-colors"
                  />
                  {activeFeature === index && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 rounded-full border-2 border-white"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="min-h-screen flex items-center justify-center px-6 relative">
        <motion.div 
          style={{ opacity }}
          className="max-w-6xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <CloudLightning className="w-16 h-16 mx-auto text-cyan-400 mb-8" />
            <h2 className="text-5xl md:text-6xl font-black mb-8">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Ready to Transform
              </span>
              <br />
              <span className="text-gray-300">Your R&D Process?</span>
            </h2>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
              Join forward-thinking companies that are already leveraging our AI engine 
              to accelerate innovation and drive meaningful results.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {['Predictive Accuracy', 'Time Savings', 'ROI Increase'].map((stat, index) => (
              <div key={index} className="p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="text-5xl font-bold text-cyan-400 mb-2">98%</div>
                <div className="text-gray-400">{stat}</div>
              </div>
            ))}
          </motion.div>

          <motion.a
            href="/login"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: [
                "0 0 30px rgba(6, 182, 212, 0.4)",
                "0 0 60px rgba(6, 182, 212, 0.7)",
                "0 0 30px rgba(6, 182, 212, 0.4)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center px-16 py-6 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 text-xl font-bold space-x-4 relative overflow-hidden group"
          >
            <Zap className="w-6 h-6" />
            <span>Start Your Cognitive Journey</span>
            <ChevronRight className="w-6 h-6" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                RD AI Engine
              </span>
            </div>
            
            <div className="text-gray-500 text-sm">
              © 2024 RD AI Engine. All intellectual property secured.
            </div>
            
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}