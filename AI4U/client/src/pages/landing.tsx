import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Database, 
  Bot, 
  TrendingUp, 
  Shield, 
  Upload, 
  MessageSquare, 
  Sparkles,
  ArrowRight,
  Check
} from "lucide-react";

const features = [
  {
    icon: Database,
    title: "Automated Data Analysis",
    description: "Upload your CSV and get instant insights without writing a single line of code"
  },
  {
    icon: Bot,
    title: "AI-Powered Insights",
    description: "Our advanced AI understands your data and answers your questions in plain English"
  },
  {
    icon: TrendingUp,
    title: "Predictive Modeling",
    description: "Discover trends and patterns to make data-driven decisions with confidence"
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Enterprise-grade security with comprehensive validation and encryption"
  }
];

const steps = [
  {
    number: "01",
    title: "Upload Your CSV",
    description: "Drag and drop your data file - we'll validate and sanitize it automatically",
    icon: Upload
  },
  {
    number: "02",
    title: "Ask Questions",
    description: "Chat with AI about your data like you're talking to an expert analyst",
    icon: MessageSquare
  },
  {
    number: "03",
    title: "Get Insights",
    description: "Receive actionable insights, visualizations, and recommendations instantly",
    icon: Sparkles
  }
];

const securityFeatures = [
  "SQL Injection Protection",
  "XSS Prevention",
  "10MB File Size Limit",
  "100K Row Validation",
  "Cell-Level Sanitization",
  "Encrypted Storage"
];

function FloatingShape({ delay = 0, duration = 20 }: { delay?: number; duration?: number }) {
  return (
    <motion.div
      className="absolute rounded-full opacity-10"
      style={{
        background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--chart-2)))",
        width: Math.random() * 300 + 100,
        height: Math.random() * 300 + 100,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
      animate={{
        y: [0, -30, 0],
        x: [0, 30, 0],
        rotate: [0, 360],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Floating Shapes Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <FloatingShape key={i} delay={i * 2} duration={15 + i * 2} />
        ))}
        
        {/* Gradient Overlay */}
        <div 
          className="absolute inset-0" 
          style={{
            background: `
              radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, hsl(var(--chart-2) / 0.15) 0%, transparent 50%)
            `
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-24">
        <div className="max-w-7xl mx-auto w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* 3D Animated Logo */}
            <motion.h1
              className="font-display text-7xl md:text-8xl lg:text-9xl font-bold mb-6"
              style={{
                background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--chart-2)))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              initial={{ scale: 0.8, rotateX: -20 }}
              animate={{ scale: 1, rotateX: 0 }}
              transition={{ duration: 1, type: "spring" }}
            >
              AI4U
            </motion.h1>

            <motion.h2
              className="text-2xl md:text-3xl text-muted-foreground mb-4 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Your AI-Powered Data Science Hub
            </motion.h2>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Upload your CSV files and let our AI handle the rest. From data analysis to 
              predictive modeling, we provide intelligent solutions for everyone.{" "}
              <span className="text-foreground font-semibold">No technical knowledge required.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                size="lg"
                className="text-lg px-8 py-6 gap-2 group shadow-xl"
                onClick={() => window.location.href = "/login"}
                data-testid="button-get-started"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              Powerful Features
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to transform your data into actionable insights
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                >
                  <Card className="p-6 h-full backdrop-blur-xl bg-card/60 border-white/10 hover-elevate">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              How It Works
            </h3>
            <p className="text-xl text-muted-foreground">
              Three simple steps to unlock the power of your data
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-chart-2 to-primary opacity-20" />
            
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-primary/50">
                      <Icon className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <div className="text-6xl font-bold text-primary/10 absolute top-0 -z-10">
                      {step.number}
                    </div>
                    <h4 className="text-2xl font-semibold mb-3">{step.title}</h4>
                    <p className="text-muted-foreground max-w-sm">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Shield className="w-16 h-16 text-primary mx-auto mb-6" />
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              Enterprise-Grade Security
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your data is protected with comprehensive validation and encryption
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Card className="p-8 backdrop-blur-xl bg-card/60">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {securityFeatures.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-gradient-to-br from-primary/20 to-chart-2/20 rounded-2xl p-12 border border-white/10"
          >
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              Start Analyzing Your Data Today
            </h3>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users who trust AI4U for their data analysis needs
            </p>
            <Button
              size="lg"
              className="text-lg px-8 py-6 gap-2 group shadow-xl"
              onClick={() => window.location.href = "/login"}
              data-testid="button-get-started-footer"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              No credit card required • Free to start
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
