import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  ArrowLeft, 
  Mail, 
  Lock, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Chrome
} from "lucide-react";
import { Link } from "wouter";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showStrength, setShowStrength] = useState(false);

  const calculatePasswordStrength = (pwd: string): number => {
    let strength = 0;
    if (pwd.length >= 8) strength += 25;
    if (pwd.length >= 12) strength += 25;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength += 25;
    if (/\d/.test(pwd)) strength += 15;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) strength += 10;
    return Math.min(strength, 100);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setShowStrength(value.length > 0);
    setPasswordStrength(calculatePasswordStrength(value));
  };

  const getStrengthColor = (strength: number): string => {
    if (strength < 30) return "bg-destructive";
    if (strength < 60) return "bg-chart-4";
    if (strength < 90) return "bg-chart-2";
    return "bg-chart-3";
  };

  const getStrengthText = (strength: number): string => {
    if (strength < 30) return "Weak";
    if (strength < 60) return "Fair";
    if (strength < 90) return "Good";
    return "Strong";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to Replit Auth endpoint which handles the actual authentication
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 -z-10" 
        style={{
          background: `
            radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, hsl(var(--chart-2) / 0.1) 0%, transparent 50%)
          `
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Back to Home */}
        <Link href="/">
          <Button variant="ghost" className="mb-6 gap-2" data-testid="button-back-home">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>

        <Card className="p-8 backdrop-blur-xl bg-card/60">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Welcome to AI4U</h1>
            <p className="text-muted-foreground">
              Sign in to start analyzing your data with AI
            </p>
          </div>

          {/* Info Alert */}
          <Alert className="mb-6 border-primary/20 bg-primary/5">
            <AlertCircle className="h-4 w-4 text-primary" />
            <AlertDescription className="text-sm">
              This form demonstrates the UI requirements. Click "Continue with Replit" below to securely sign in via OAuth (Google, GitHub, Email, etc.)
            </AlertDescription>
          </Alert>

          {/* Demo Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  data-testid="input-email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  className="pl-10"
                  data-testid="input-password"
                />
              </div>

              {/* Password Strength Indicator */}
              {showStrength && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-2 pt-2"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Password Strength:</span>
                    <span className={`font-medium ${
                      passwordStrength < 30 ? 'text-destructive' :
                      passwordStrength < 60 ? 'text-chart-4' :
                      passwordStrength < 90 ? 'text-chart-2' : 'text-chart-3'
                    }`} data-testid="text-password-strength">
                      {getStrengthText(passwordStrength)}
                    </span>
                  </div>
                  <Progress 
                    value={passwordStrength} 
                    className={`h-2 ${getStrengthColor(passwordStrength)}`}
                    data-testid="progress-password-strength"
                  />
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    <li className="flex items-center gap-2">
                      {password.length >= 8 ? (
                        <CheckCircle2 className="w-3 h-3 text-chart-3" />
                      ) : (
                        <div className="w-3 h-3 rounded-full border border-muted-foreground" />
                      )}
                      At least 8 characters
                    </li>
                    <li className="flex items-center gap-2">
                      {/[a-z]/.test(password) && /[A-Z]/.test(password) ? (
                        <CheckCircle2 className="w-3 h-3 text-chart-3" />
                      ) : (
                        <div className="w-3 h-3 rounded-full border border-muted-foreground" />
                      )}
                      Uppercase & lowercase letters
                    </li>
                    <li className="flex items-center gap-2">
                      {/\d/.test(password) ? (
                        <CheckCircle2 className="w-3 h-3 text-chart-3" />
                      ) : (
                        <div className="w-3 h-3 rounded-full border border-muted-foreground" />
                      )}
                      At least one number
                    </li>
                    <li className="flex items-center gap-2">
                      {/[!@#$%^&*(),.?":{}|<>]/.test(password) ? (
                        <CheckCircle2 className="w-3 h-3 text-chart-3" />
                      ) : (
                        <div className="w-3 h-3 rounded-full border border-muted-foreground" />
                      )}
                      Special character
                    </li>
                  </ul>
                </motion.div>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full gap-2 mt-6" 
              size="lg"
              data-testid="button-continue-replit"
            >
              <Chrome className="w-4 h-4" />
              Continue with Replit Auth
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Secure OAuth authentication powered by Replit</p>
            <p className="mt-2">Supports Google, GitHub, X, Apple, and Email/Password</p>
          </div>
        </Card>

        {/* Additional Info */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>By continuing, you agree to AI4U's Terms of Service and Privacy Policy</p>
        </div>
      </motion.div>
    </div>
  );
}
