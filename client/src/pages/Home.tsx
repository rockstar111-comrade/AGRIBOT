import { Link } from "wouter";
import { motion } from "framer-motion";
import { MessageSquare, Scan, ArrowRight, Sprout, Leaf, Sun } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function HomePage() {
  const { user } = useAuth();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-12">
      <section className="relative rounded-3xl overflow-hidden bg-primary text-white p-8 md:p-16 shadow-2xl shadow-primary/20">
        <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 p-24 bg-accent/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6 text-accent">
            <Sun className="w-4 h-4" />
            <span>Welcome back, {user?.username}</span>
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            Smart Solutions for <br/>
            <span className="text-accent">Healthy Crops</span>
          </h1>
          <p className="text-lg text-white/80 mb-8 max-w-xl leading-relaxed">
            Your personal AI agriculture assistant. Get instant advice on farming techniques and diagnose crop diseases with just a photo.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/chat"
              className="px-6 py-3 rounded-xl bg-white text-primary font-bold shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              Start Chatting
            </Link>
            <Link 
              href="/disease-detection"
              className="px-6 py-3 rounded-xl bg-primary-foreground/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <Scan className="w-5 h-5" />
              Check Crop Health
            </Link>
          </div>
        </div>
      </section>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 gap-6"
      >
        <motion.div variants={item}>
          <Link href="/chat">
            <div className="group h-full p-8 bg-card rounded-3xl border border-border shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-24 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <MessageSquare className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-3">AI Crop Consultant</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Ask questions about fertilizers, irrigation, pest control, or weather in your local language (Telugu, Hindi, English).
                </p>
                <div className="flex items-center text-primary font-bold group-hover:gap-2 transition-all">
                  Chat Now <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        <motion.div variants={item}>
          <Link href="/disease-detection">
            <div className="group h-full p-8 bg-card rounded-3xl border border-border shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-24 bg-destructive/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-destructive/10 transition-colors" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-destructive/10 text-destructive rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Scan className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-3">Disease Detector</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Upload a photo of your affected crop leaf to instantly identify diseases and get treatment recommendations.
                </p>
                <div className="flex items-center text-destructive font-bold group-hover:gap-2 transition-all">
                  Analyze Photo <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Sprout, label: "Crop Planning", color: "text-primary bg-primary/10" },
          { icon: Leaf, label: "Soil Health", color: "text-accent bg-accent/10" },
          { icon: Sun, label: "Weather Alerts", color: "text-primary bg-primary/10" },
          { icon: MessageSquare, label: "Expert Support", color: "text-secondary-foreground bg-secondary" },
        ].map((feature, i) => (
          <div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all text-center group">
            <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3 ${feature.color} group-hover:scale-110 transition-transform`}>
              <feature.icon className="w-6 h-6" />
            </div>
            <span className="font-semibold text-foreground">{feature.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
