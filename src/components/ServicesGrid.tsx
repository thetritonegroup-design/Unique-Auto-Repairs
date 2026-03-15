import { motion } from "framer-motion";
import { Settings, ShieldCheck, Zap, Wrench, Car, Activity } from "lucide-react";

const services = [
  {
    title: "Expert Diagnostics",
    description: "Advanced scanning and fault-finding to pinpoint issues accurately the first time.",
    icon: Activity,
  },
  {
    title: "Precision Servicing",
    description: "Comprehensive logbook servicing that maintains your warranty and vehicle health.",
    icon: Settings,
  },
  {
    title: "Brakes & Suspension",
    description: "Critical safety repairs using premium parts for reliable stopping power and handling.",
    icon: ShieldCheck,
  },
  {
    title: "Engine & Mechanical",
    description: "From minor repairs to major engine work, handled by qualified technicians.",
    icon: Wrench,
  },
  {
    title: "WOF & Inspections",
    description: "Thorough safety checks to keep your vehicle road-legal and secure.",
    icon: Car,
  },
  {
    title: "Auto Electrical",
    description: "Specialized electrical repairs, battery testing, and component replacement.",
    icon: Zap,
  },
];

export function ServicesGrid() {
  return (
    <section className="relative w-full bg-white py-24 lg:py-32 overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-950 mb-6">
            Capabilities built for <br />
            <span className="text-zinc-500">modern vehicles.</span>
          </h2>
          <p className="text-lg text-zinc-600 leading-relaxed">
            We combine decades of hands-on mechanical experience with the latest diagnostic technology to deliver uncompromising quality.
          </p>
        </div>

        {/* Baseten-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200/60 border-dashed">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 border-r border-b border-zinc-200/60 border-dashed bg-white/50 backdrop-blur-sm hover:bg-zinc-50/80 transition-colors duration-300"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 ring-1 ring-zinc-200/50 group-hover:bg-rose-50 group-hover:text-rose-600 group-hover:ring-rose-200 transition-all duration-300">
                <service.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-zinc-950">
                {service.title}
              </h3>
              <p className="text-zinc-600 leading-relaxed text-sm">
                {service.description}
              </p>
              
              {/* Subtle hover line effect */}
              <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-rose-500 transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
