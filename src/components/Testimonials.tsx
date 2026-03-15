import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "James T.",
    role: "Local Commuter",
    text: "Finally found a mechanic I can trust. They explained exactly what was wrong with my brakes without trying to upsell me. Fast, honest, and professional.",
    rating: 5.0,
    featured: true,
  },
  {
    name: "Sarah Jenkins",
    role: "Family SUV Owner",
    text: "The team at Unique Auto Repairs sorted out my engine warning light in an hour. The workshop is spotless and the service is top-tier.",
    rating: 4.9,
    featured: false,
  },
  {
    name: "Mark O'Connor",
    role: "Fleet Manager",
    text: "We send all our commercial vehicles here. They understand that downtime costs money, so they get the job done right the first time.",
    rating: 5.0,
    featured: false,
  },
  {
    name: "Elena R.",
    role: "First-time Customer",
    text: "Booking was incredibly easy. They sent me a detailed quote before starting any work. My car runs smoother than it has in years.",
    rating: 4.8,
    featured: false,
  },
];

export function Testimonials() {
  return (
    <section className="relative w-full bg-zinc-50 py-24 lg:py-32 overflow-hidden">
      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-1.5 text-sm font-medium text-rose-700 mb-6"
          >
            <Star className="h-4 w-4 fill-rose-500 text-rose-500" />
            <span>Trusted by locals</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-950 mb-6">
            Our trusted <span className="bg-rose-500 text-white px-3 py-1 rounded-lg inline-block transform -rotate-2">Clients</span>
          </h2>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Our mission is to drive safety and reliability by delivering superior automotive services that exceed expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl bg-white border border-zinc-200/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] ${
                testimonial.featured ? "md:-rotate-2 md:scale-105 z-10 border-rose-100 shadow-rose-100/50" : "z-0"
              }`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-950">{testimonial.name}</h4>
                    <p className="text-xs text-zinc-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-zinc-700">
                  {testimonial.rating.toFixed(1)}
                  <Star className="h-4 w-4 fill-emerald-500 text-emerald-500" />
                </div>
              </div>
              
              <div className="relative">
                <Quote className="absolute -top-2 -left-2 h-8 w-8 text-zinc-100 -z-10" />
                <p className="text-zinc-600 leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
