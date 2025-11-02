import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Calendar } from "./ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon, Clock, DollarSign, Star } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";

interface BookingPageProps {
  onNavigate: (page: string) => void;
}

export function BookingPage({ onNavigate }: BookingPageProps) {
  const [date, setDate] = useState<Date>();
  const [selectedCaretaker, setSelectedCaretaker] = useState<string>();
  const [serviceType, setServiceType] = useState<string>();
  const [duration, setDuration] = useState<string>();

  const caretakers = [
    { id: "1", name: "Sarah Johnson", rating: 4.9, rate: 25, specialty: "Elderly Care" },
    { id: "2", name: "Michael Chen", rating: 4.8, rate: 22, specialty: "Child Care" },
    { id: "3", name: "Emily Davis", rating: 5.0, rate: 30, specialty: "Special Needs" }
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('payment');
  };

  const selectedCaretakerData = caretakers.find(c => c.id === selectedCaretaker);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-4xl text-white mb-2">Book a Caretaker</h1>
          <p className="text-slate-400">Select your preferences and schedule your care service</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Booking Form */}
          <div className="md:col-span-2">
            <Card className="bg-slate-900 border-slate-800 p-6">
              <form onSubmit={handleBooking} className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-slate-300">Select Caretaker</Label>
                  <Select value={selectedCaretaker} onValueChange={setSelectedCaretaker}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Choose a caretaker" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      {caretakers.map((caretaker) => (
                        <SelectItem key={caretaker.id} value={caretaker.id} className="text-white">
                          <div className="flex items-center justify-between w-full">
                            <span>{caretaker.name}</span>
                            <div className="flex items-center gap-2 ml-4">
                              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                              <span className="text-sm">{caretaker.rating}</span>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Service Type</Label>
                  <Select value={serviceType} onValueChange={setServiceType}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Select service type" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="elderly" className="text-white">Elderly Care</SelectItem>
                      <SelectItem value="child" className="text-white">Child Care</SelectItem>
                      <SelectItem value="special" className="text-white">Special Needs Care</SelectItem>
                      <SelectItem value="companion" className="text-white">Companionship</SelectItem>
                      <SelectItem value="medical" className="text-white">Medical Assistance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-slate-300">Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full bg-slate-800 border-slate-700 text-white justify-start"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-slate-800 border-slate-700">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                          className="bg-slate-800 text-white"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-300">Duration</Label>
                    <Select value={duration} onValueChange={setDuration}>
                      <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-700">
                        <SelectItem value="2" className="text-white">2 hours</SelectItem>
                        <SelectItem value="4" className="text-white">4 hours</SelectItem>
                        <SelectItem value="8" className="text-white">8 hours (Full day)</SelectItem>
                        <SelectItem value="12" className="text-white">12 hours</SelectItem>
                        <SelectItem value="24" className="text-white">24 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time" className="text-slate-300">Start Time</Label>
                  <Input
                    id="time"
                    type="time"
                    className="bg-slate-800 border-slate-700 text-white"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" className="text-slate-300">Service Address</Label>
                  <Input
                    id="address"
                    type="text"
                    placeholder="Enter full address"
                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-slate-300">Special Instructions (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any specific requirements or notes..."
                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                    rows={4}
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={!selectedCaretaker || !date || !serviceType || !duration}
                >
                  Continue to Payment
                </Button>
              </form>
            </Card>
          </div>

          {/* Booking Summary */}
          <div>
            <Card className="bg-slate-900 border-slate-800 p-6 sticky top-6">
              <h3 className="text-white text-xl mb-4">Booking Summary</h3>
              
              {selectedCaretakerData ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white">
                      {selectedCaretakerData.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="text-white">{selectedCaretakerData.name}</h4>
                      <p className="text-slate-400 text-sm">{selectedCaretakerData.specialty}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Hourly Rate</span>
                      <span className="text-white">${selectedCaretakerData.rate}/hr</span>
                    </div>
                    
                    {duration && (
                      <>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400">Duration</span>
                          <span className="text-white">{duration} hours</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400">Service Fee</span>
                          <span className="text-white">$5.00</span>
                        </div>
                        <div className="border-t border-slate-800 pt-3 mt-3">
                          <div className="flex items-center justify-between">
                            <span className="text-white">Total</span>
                            <span className="text-white text-xl">
                              ${(selectedCaretakerData.rate * parseInt(duration) + 5).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="bg-blue-950 border border-blue-800 rounded-lg p-4 mt-4">
                    <div className="flex items-start gap-2">
                      <DollarSign className="w-5 h-5 text-blue-400 mt-0.5" />
                      <div>
                        <p className="text-blue-300 text-sm">100% Money Back Guarantee</p>
                        <p className="text-blue-400 text-xs mt-1">Cancel up to 24 hours before for a full refund</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-slate-400 text-center py-8">
                  Select a caretaker to see pricing details
                </p>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
