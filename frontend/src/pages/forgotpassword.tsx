import { useState } from "react";
import { Link } from "react-router-dom";
import { Shield, ArrowLeft, Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { toast } = useToast();

  const sanitize = (v: string) => v.replace(/[<>"'&]/g, "").slice(0, 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      toast({ title: "Reset link sent (mock)", description: "Check your email for the reset link." });
    }, 1000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Shield className="h-9 w-9 text-primary" />
          <span className="text-2xl font-bold tracking-tight text-foreground">CloudGuard</span>
        </div>

        <div className="glass-card p-8">
          <Link to="/login" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
            <ArrowLeft className="h-4 w-4" /> Back to login
          </Link>

          {!sent ? (
            <>
              <div className="flex items-center justify-center mb-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="h-7 w-7 text-primary" />
                </div>
              </div>
              <h1 className="text-xl font-bold text-foreground text-center mb-1">Forgot your password?</h1>
              <p className="text-sm text-muted-foreground text-center mb-6">
                Enter your email and we'll send you a reset link
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Email address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(sanitize(e.target.value))}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-border/50 bg-secondary/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 neon-glow-primary"
                >
                  {loading ? (
                    <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <>Send Reset Link <Send className="h-4 w-4" /></>
                  )}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="flex items-center justify-center mb-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Send className="h-7 w-7 text-primary" />
                </div>
              </div>
              <h1 className="text-xl font-bold text-foreground mb-1">Check your email</h1>
              <p className="text-sm text-muted-foreground mb-6">
                We sent a password reset link to{" "}
                <span className="text-foreground font-medium">{email}</span>
              </p>
              <button
                onClick={() => setSent(false)}
                className="text-sm text-primary hover:underline font-medium"
              >
                Didn't receive it? Try again
              </button>
            </div>
          )}
        </div>

        <p className="text-[11px] text-muted-foreground text-center mt-6">
          Protected by CloudGuard Security
        </p>
      </div>
    </div>
  );
}