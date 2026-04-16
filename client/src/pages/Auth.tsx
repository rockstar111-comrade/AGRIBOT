import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertUserSchema, type InsertUser } from "@shared/schema";
import { Sprout, Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register } = useAuth();

  const form = useForm<InsertUser>({
    resolver: zodResolver(insertUserSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (data: InsertUser) => {
    if (isLogin) {
      login.mutate(data);
    } else {
      register.mutate(data);
    }
  };

  const isPending = login.isPending || register.isPending;

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center p-8 lg:p-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-primary mb-6">
              <div className="bg-primary/10 p-2 rounded-xl">
                <Sprout className="w-8 h-8" />
              </div>
              <span className="font-display font-bold text-2xl">AgriBot</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground tracking-tight">
              {isLogin ? "Welcome back" : "Start your journey"}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {isLogin 
                ? "Enter your details to access your farming assistant." 
                : "Create an account to get personalized agriculture advice."}
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-8">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Username</label>
              <input
                {...form.register("username")}
                className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                placeholder="Enter your username"
              />
              {form.formState.errors.username && (
                <p className="text-sm text-destructive">{form.formState.errors.username.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Password</label>
              <input
                type="password"
                {...form.register("password")}
                className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:bg-background focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                placeholder="••••••••"
              />
              {form.formState.errors.password && (
                <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-white bg-primary shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isLogin ? "Sign In" : "Create Account"}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            {(login.error || register.error) && (
              <div className="p-4 rounded-xl bg-destructive/10 text-destructive text-sm font-medium text-center">
                {login.error?.message || register.error?.message}
              </div>
            )}
          </form>

          <div className="text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block relative bg-muted overflow-hidden">
        {/* Descriptive alt text for accessibility and fallback */}
        {/* agriculture farm field sunlight */}
        <img
          src="agri.jpg"
          alt="Lush green agriculture field"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-16 text-white">
          <h2 className="font-display font-bold text-4xl mb-4">Smart Farming for a Better Future</h2>
          <p className="text-lg text-white/80 max-w-md">
            Use AI to diagnose crop diseases instantly and get personalized farming advice in your local language.
          </p>
        </div>
      </div>
    </div>
  );
}
