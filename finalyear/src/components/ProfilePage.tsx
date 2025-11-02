import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Calendar, MapPin, Phone, Mail, Edit, Star } from "lucide-react";
import { useState } from "react";

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
    bio: "Looking for a reliable caretaker for my elderly mother. She needs assistance with daily activities and companionship."
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Profile Header */}
        <Card className="bg-slate-900 border-slate-800 p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <Avatar className="w-24 h-24">
              <AvatarFallback className="bg-blue-600 text-white text-2xl">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl text-white mb-2">{profile.name}</h1>
                  <Badge className="bg-blue-600 text-white">Client</Badge>
                </div>
                <Button
                  variant="outline"
                  className="border-slate-700 text-slate-300 hover:bg-slate-800"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-3 text-slate-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span className="text-sm">{profile.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span className="text-sm">{profile.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span className="text-sm">{profile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-400" />
                  <span className="text-sm">Member since 2024</span>
                </div>
              </div>
            </div>
          </div>

          {isEditing && (
            <div className="mt-6 pt-6 border-t border-slate-800 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-300">Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-slate-300">Phone</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location" className="text-slate-300">Location</Label>
                <Input
                  id="location"
                  value={profile.location}
                  onChange={(e) => setProfile({...profile, location: e.target.value})}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio" className="text-slate-300">Bio</Label>
                <Textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  className="bg-slate-800 border-slate-700 text-white"
                  rows={4}
                />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setIsEditing(false)}>
                Save Changes
              </Button>
            </div>
          )}
        </Card>

        {/* Tabs Section */}
        <Tabs defaultValue="bookings" className="w-full">
          <TabsList className="bg-slate-900 border border-slate-800 w-full">
            <TabsTrigger value="bookings" className="flex-1 data-[state=active]:bg-blue-600">
              My Bookings
            </TabsTrigger>
            <TabsTrigger value="favorites" className="flex-1 data-[state=active]:bg-blue-600">
              Favorites
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex-1 data-[state=active]:bg-blue-600">
              Reviews
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="mt-6">
            <div className="space-y-4">
              {[
                { caretaker: "Sarah Johnson", date: "Nov 5, 2025", time: "9:00 AM - 5:00 PM", status: "Upcoming" },
                { caretaker: "Michael Chen", date: "Oct 28, 2025", time: "10:00 AM - 4:00 PM", status: "Completed" }
              ].map((booking, idx) => (
                <Card key={idx} className="bg-slate-900 border-slate-800 p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white">
                        {booking.caretaker.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="text-white">{booking.caretaker}</h3>
                        <p className="text-slate-400 text-sm">{booking.date} • {booking.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={booking.status === "Upcoming" ? "bg-green-600" : "bg-slate-700"}>
                        {booking.status}
                      </Badge>
                      <Button 
                        variant="outline" 
                        className="border-slate-700 text-slate-300"
                        onClick={() => onNavigate('booking')}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="favorites" className="mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { name: "Sarah Johnson", rating: 4.9, specialty: "Elderly Care" },
                { name: "Emily Davis", rating: 5.0, specialty: "Special Needs" }
              ].map((caretaker, idx) => (
                <Card key={idx} className="bg-slate-900 border-slate-800 p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl">
                      {caretaker.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="text-white">{caretaker.name}</h4>
                      <p className="text-slate-400 text-sm">{caretaker.specialty}</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-slate-300 text-sm">{caretaker.rating}</span>
                      </div>
                    </div>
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
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <Card className="bg-slate-900 border-slate-800 p-8 text-center">
              <p className="text-slate-400">No reviews yet</p>
              <p className="text-slate-500 text-sm mt-2">Your reviews will appear here after booking services</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
