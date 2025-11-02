import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Heart, Shield, Clock, Star } from "lucide-react";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl mb-6 text-white">
            Welcome to <span className="text-blue-400">CareConnect</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Connect with professional caretakers who provide compassionate care tailored to your needs
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8"
              onClick={() => onNavigate('booking')}
            >
              Find a Caretaker
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-blue-400 text-blue-400 hover:bg-blue-950"
              onClick={() => onNavigate('signup')}
            >
              Become a Caretaker
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <Card className="bg-slate-900 border-slate-800 p-6 text-center">
            <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-white mb-2">Compassionate Care</h3>
            <p className="text-slate-400 text-sm">
              Professional caretakers who truly care
            </p>
          </Card>

          <Card className="bg-slate-900 border-slate-800 p-6 text-center">
            <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-white mb-2">Verified Professionals</h3>
            <p className="text-slate-400 text-sm">
              All caretakers are background checked
            </p>
          </Card>

          <Card className="bg-slate-900 border-slate-800 p-6 text-center">
            <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-white mb-2">24/7 Availability</h3>
            <p className="text-slate-400 text-sm">
              Care when you need it most
            </p>
          </Card>

          <Card className="bg-slate-900 border-slate-800 p-6 text-center">
            <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-white mb-2">Top Rated</h3>
            <p className="text-slate-400 text-sm">
              Highly reviewed by families
            </p>
          </Card>
        </div>

        {/* Featured Caretakers */}
        <div className="mb-16">
          <h2 className="text-3xl text-white mb-8 text-center">Featured Caretakers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Sarah Johnson", rating: 4.9, experience: "8 years", specialty: "Elderly Care" },
              { name: "Michael Chen", rating: 4.8, experience: "5 years", specialty: "Child Care" },
              { name: "Emily Davis", rating: 5.0, experience: "10 years", specialty: "Special Needs" }
            ].map((caretaker, idx) => (
              <Card key={idx} className="bg-slate-900 border-slate-800 p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl">
                    {caretaker.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-white">{caretaker.name}</h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-slate-300 text-sm">{caretaker.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <p className="text-slate-400 text-sm">
                    <span className="text-slate-300">Experience:</span> {caretaker.experience}
                  </p>
                  <p className="text-slate-400 text-sm">
                    <span className="text-slate-300">Specialty:</span> {caretaker.specialty}
                  </p>
                </div>
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => onNavigate('booking')}
                >
                  Book Now
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-blue-900 to-blue-800 border-blue-700 p-12 text-center">
          <h2 className="text-3xl text-white mb-4">Ready to Get Started?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of families who trust CareConnect for their care needs
          </p>
          <Button 
            size="lg"
            className="bg-white text-blue-900 hover:bg-slate-100"
            onClick={() => onNavigate('signup')}
          >
            Create Your Account
          </Button>
        </Card>
      </div>
    </div>
  );
}
