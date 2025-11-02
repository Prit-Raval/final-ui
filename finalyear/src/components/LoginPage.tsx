import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { useState } from "react";

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - navigate to profile
    onNavigate('profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center px-4">
      <Card className="bg-slate-900 border-slate-800 p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl text-white mb-2">
            Welcome Back to <span className="text-blue-400">CareConnect</span>
          </h1>
          <p className="text-slate-400">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-300">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-300">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              required
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox id="remember" className="border-slate-600" />
              <Label htmlFor="remember" className="text-slate-400 text-sm cursor-pointer">
                Remember me
              </Label>
            </div>
            <Button 
              type="button"
              variant="link" 
              className="text-blue-400 hover:text-blue-300 p-0 h-auto"
            >
              Forgot password?
            </Button>
          </div>

          <Button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-400">
            Don't have an account?{" "}
            <Button
              variant="link"
              className="text-blue-400 hover:text-blue-300 p-0 h-auto"
              onClick={() => onNavigate('signup')}
            >
              Sign up
            </Button>
          </p>
        </div>

        <div className="mt-6 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-slate-900 text-slate-400">Or continue with</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <Button 
            type="button"
            variant="outline" 
            className="bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
          >
            Google
          </Button>
          <Button 
            type="button"
            variant="outline" 
            className="bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
          >
            Facebook
          </Button>
        </div>
      </Card>
    </div>
  );
}
