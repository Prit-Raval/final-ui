import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { useState } from "react";

interface SignupPageProps {
  onNavigate: (page: string) => void;
}

export function SignupPage({ onNavigate }: SignupPageProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "client"
  });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock signup - navigate to profile
    onNavigate('profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center px-4 py-8">
      <Card className="bg-slate-900 border-slate-800 p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl text-white mb-2">
            Join <span className="text-blue-400">CareConnect</span>
          </h1>
          <p className="text-slate-400">Create your account to get started</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-slate-300">Full Name</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-300">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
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
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-slate-300">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              required
            />
          </div>

          <div className="space-y-3">
            <Label className="text-slate-300">I want to:</Label>
            <RadioGroup 
              value={formData.userType}
              onValueChange={(value) => setFormData({...formData, userType: value})}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="client" id="client" className="border-slate-600" />
                <Label htmlFor="client" className="text-slate-400 cursor-pointer">
                  Find a caretaker
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="caretaker" id="caretaker" className="border-slate-600" />
                <Label htmlFor="caretaker" className="text-slate-400 cursor-pointer">
                  Become a caretaker
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex items-start space-x-2">
            <Checkbox id="terms" className="border-slate-600 mt-1" required />
            <Label htmlFor="terms" className="text-slate-400 text-sm cursor-pointer">
              I agree to the Terms of Service and Privacy Policy
            </Label>
          </div>

          <Button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Create Account
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-400">
            Already have an account?{" "}
            <Button
              variant="link"
              className="text-blue-400 hover:text-blue-300 p-0 h-auto"
              onClick={() => onNavigate('login')}
            >
              Sign in
            </Button>
          </p>
        </div>
      </Card>
    </div>
  );
}
