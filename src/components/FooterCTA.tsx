import { motion } from "framer-motion";
import { Phone, Calendar, ArrowRight, Shield } from "lucide-react";

export function FooterCTA() {
  return (
    <section className="relative w-full bg-zinc-950 py-24 lg:py-32 overflow-hidden">
      {/* Subtle animated background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-full bg-rose-600/10 blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-zinc-900 border border-zinc-800 mb-8 shadow-2xl"
          >
            <Shield className="h-8 w-8 text-rose-500" />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6"
          >
            Ready to get back on the road?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto"
          >
            Book your service today and experience the difference of a premium, independent workshop that puts quality and honesty first.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="group relative inline-flex h-14 w-full sm:w-auto items-center justify-center overflow-hidden rounded-xl bg-rose-600 px-8 font-medium text-white transition-all duration-300 hover:bg-rose-500 hover:shadow-[0_0_40px_rgba(225,29,72,0.4)]">
              <Calendar className="mr-2 h-5 w-5" />
              <span>Book an Appointment</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button className="inline-flex h-14 w-full sm:w-auto items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 px-8 font-medium text-white transition-all duration-300 hover:bg-zinc-800">
              <Phone className="mr-2 h-5 w-5 text-zinc-400" />
              <span>Call 0800 UNIQUE</span>
            </button>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-24 pt-8 border-t border-zinc-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} Unique Auto Repairs. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">Services</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">About</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Contact</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </section>
  );
}
