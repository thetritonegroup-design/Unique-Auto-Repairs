import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const capabilities = [
  "Logbook Servicing (All Makes & Models)",
  "Advanced Engine Diagnostics",
  "Brake Pad & Rotor Replacement",
  "Suspension & Steering Repairs",
  "WOF Inspections & Repairs",
  "Auto Electrical & Battery Testing",
  "Transmission Servicing",
  "Cooling System Repairs",
  "Exhaust System Repairs",
  "Pre-Purchase Inspections",
];

export function DetailedServices() {
  return (
    <section className="relative w-full bg-zinc-950 py-24 lg:py-32 overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left side: Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800/50 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1974&auto=format&fit=crop"
                alt="Mechanic working on engine"
                className="h-full w-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
              
              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute bottom-8 left-8 right-8 rounded-2xl bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 p-6 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/20 text-rose-500 font-bold text-xl ring-1 ring-rose-500/30">
                    15+
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Years Experience</h4>
                    <p className="text-zinc-400 text-sm">Serving the local community</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side: Content */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
                Comprehensive care for <br />
                <span className="text-zinc-500">every make and model.</span>
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Whether you drive a European luxury sedan, a reliable family SUV, or a commercial fleet vehicle, our workshop is equipped to handle it. We use premium parts and adhere strictly to manufacturer specifications.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {capabilities.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  <span className="text-zinc-300 text-sm md:text-base">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-12"
            >
              <button className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-white px-8 font-medium text-zinc-950 transition-all duration-300 hover:bg-zinc-200">
                <span className="mr-2">View Full Service List</span>
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
