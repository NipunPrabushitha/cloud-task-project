import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Server, Shield, Layers } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full flex-col justify-center gap-4 py-24 md:py-32 lg:py-40 flex items-center text-center px-4 relative flex-1 overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background">
          <div className="absolute left-[10%] top-[10%] h-[400px] w-[400px] rounded-full bg-primary/20 cloud-blur"></div>
          <div className="absolute right-[10%] bottom-[10%] h-[300px] w-[300px] rounded-full bg-blue-500/10 cloud-blur" style={{ animationDelay: '2s' }}></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 max-w-4xl relative z-10"
        >
          <div className="inline-flex items-center rounded-full bg-white/5 px-4 py-1.5 text-sm font-medium border border-white/10 backdrop-blur-md shadow-2xl">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse mr-2"></span>
            Cloud-Native Microservices Ecosystem
          </div>
          <h1 className="text-5xl font-extrabold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
            Imagine the <br className="hidden sm:block" />
            <span className="gradient-text">
              Cloude
            </span>
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-2xl leading-relaxed font-light">
            A premium, decentralized backend orchestrated with an ethereal React interface. Experience the future of scalable architecture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link
              to="/register"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-10 py-2.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:scale-105"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex h-12 items-center justify-center rounded-full border border-input bg-background/50 backdrop-blur px-10 py-2.5 text-sm font-medium shadow-sm transition-all hover:bg-accent hover:text-accent-foreground"
            >
              View Dashboard
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="w-full py-24 bg-muted/10 border-y border-border/50">
        <div className="container px-4 md:px-8 mx-auto max-w-7xl">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="glassmorphism hover-glass p-8 rounded-3xl"
            >
              <div className="p-4 rounded-2xl bg-primary/10 w-fit mb-6">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Secure JWT Auth</h3>
              <p className="text-muted-foreground leading-relaxed">
                Robust token-based authentication securing your microservices interactions end-to-end.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="glassmorphism hover-glass p-8 rounded-3xl"
            >
              <div className="p-4 rounded-2xl bg-primary/10 w-fit mb-6">
                <Layers className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Service Gateway</h3>
              <p className="text-muted-foreground leading-relaxed">
                Centralized routing using Spring Cloud Gateway to efficiently direct your API calls.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="glassmorphism hover-glass p-8 rounded-3xl"
            >
              <div className="p-4 rounded-2xl bg-primary/10 w-fit mb-6">
                <Server className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Service Discovery</h3>
              <p className="text-muted-foreground leading-relaxed">
                Dynamic resolution and resilient deployments managed via Netflix Eureka registry.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
