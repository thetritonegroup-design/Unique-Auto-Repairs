import { motion } from "framer-motion";
import { ArrowRight, Wrench } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden bg-zinc-950 flex items-center pt-20">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[20%] -right-[10%] h-[800px] w-[800px] rounded-full bg-rose-600/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute -bottom-[20%] -left-[10%] h-[600px] w-[600px] rounded-full bg-zinc-800/40 blur-[100px]"
        />
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-20" />
      </div>

      {/* Integrated Car Image */}
      <div className="absolute right-0 top-0 h-full w-full lg:w-[60%] z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop"
          alt="Premium Auto Repair"
          className="h-full w-full object-cover object-right opacity-60 mix-blend-luminosity"
        />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500/10 border border-rose-500/20">
              <Wrench className="h-4 w-4 text-rose-500" />
            </div>
            <span className="text-sm font-medium tracking-widest text-zinc-400 uppercase">
              Unique Auto Repairs
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]"
          >
            Precision engineering <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-300 to-zinc-600">
              for your vehicle.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-zinc-400 max-w-xl leading-relaxed"
          >
            We don't just fix cars; we engineer reliability. Experience premium diagnostics, expert servicing, and honest workmanship from the area's most trusted independent workshop.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <button className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-white px-8 font-medium text-zinc-950 transition-all duration-300 hover:bg-zinc-200">
              <span className="mr-2">Book a Service</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button className="inline-flex h-12 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950/50 px-8 font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-zinc-800 hover:text-white">
              View Capabilities
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
