import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Badge } from "./ui/badge";
import { CreditCard, Lock, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface PaymentPageProps {
  onNavigate: (page: string) => void;
}

export function PaymentPage({ onNavigate }: PaymentPageProps) {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center px-4">
        <Card className="bg-slate-900 border-slate-800 p-8 max-w-md w-full text-center">
          <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl text-white mb-4">Booking Confirmed!</h2>
          <p className="text-slate-400 mb-6">
            Your booking has been successfully confirmed. You'll receive a confirmation email shortly.
          </p>
          <div className="bg-slate-800 rounded-lg p-4 mb-6 text-left">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Booking ID:</span>
                <span className="text-white">BK-2025-001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Caretaker:</span>
                <span className="text-white">Sarah Johnson</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date:</span>
                <span className="text-white">Nov 5, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Paid:</span>
                <span className="text-white">$205.00</span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700"
              onClick={() => onNavigate('profile')}
            >
              View My Bookings
            </Button>
            <Button 
              variant="outline"
              className="w-full border-slate-700 text-slate-300"
              onClick={() => onNavigate('home')}
            >
              Back to Home
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl text-white mb-2">Payment</h1>
          <p className="text-slate-400">Complete your booking by providing payment details</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Payment Form */}
          <div className="md:col-span-2">
            <Card className="bg-slate-900 border-slate-800 p-6">
              <form onSubmit={handlePayment} className="space-y-6">
                <div className="space-y-4">
                  <Label className="text-slate-300">Payment Method</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-3 bg-slate-800 p-4 rounded-lg border border-slate-700">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="text-slate-300 cursor-pointer flex-1">
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-5 h-5" />
                          Credit / Debit Card
                        </div>
                      </Label>
                      <div className="flex gap-2">
                        <div className="w-8 h-6 bg-slate-700 rounded"></div>
                        <div className="w-8 h-6 bg-slate-700 rounded"></div>
                        <div className="w-8 h-6 bg-slate-700 rounded"></div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 bg-slate-800 p-4 rounded-lg border border-slate-700">
                      <RadioGroupItem value="paypal" id="paypal" />
                      <Label htmlFor="paypal" className="text-slate-300 cursor-pointer flex-1">
                        PayPal
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 bg-slate-800 p-4 rounded-lg border border-slate-700">
                      <RadioGroupItem value="wallet" id="wallet" />
                      <Label htmlFor="wallet" className="text-slate-300 cursor-pointer flex-1">
                        Digital Wallet
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {paymentMethod === "card" && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="cardName" className="text-slate-300">Cardholder Name</Label>
                      <Input
                        id="cardName"
                        type="text"
                        placeholder="John Doe"
                        className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cardNumber" className="text-slate-300">Card Number</Label>
                      <Input
                        id="cardNumber"
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                        maxLength={19}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry" className="text-slate-300">Expiry Date</Label>
                        <Input
                          id="expiry"
                          type="text"
                          placeholder="MM/YY"
                          className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                          maxLength={5}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv" className="text-slate-300">CVV</Label>
                        <Input
                          id="cvv"
                          type="text"
                          placeholder="123"
                          className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                          maxLength={4}
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-green-400 mt-0.5" />
                  <div>
                    <p className="text-slate-300 text-sm">Secure Payment</p>
                    <p className="text-slate-400 text-xs mt-1">
                      Your payment information is encrypted and secure
                    </p>
                  </div>
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Complete Payment
                </Button>

                <p className="text-slate-500 text-xs text-center">
                  By completing this payment, you agree to our Terms of Service and Cancellation Policy
                </p>
              </form>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="bg-slate-900 border-slate-800 p-6 sticky top-6">
              <h3 className="text-white text-xl mb-4">Order Summary</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    SJ
                  </div>
                  <div>
                    <h4 className="text-white">Sarah Johnson</h4>
                    <p className="text-slate-400 text-sm">Elderly Care</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date</span>
                    <span className="text-white">Nov 5, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Time</span>
                    <span className="text-white">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Duration</span>
                    <span className="text-white">8 hours</span>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Subtotal</span>
                    <span className="text-white">$200.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Service Fee</span>
                    <span className="text-white">$5.00</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-800">
                    <span className="text-white">Total</span>
                    <span className="text-white text-xl">$205.00</span>
                  </div>
                </div>

                <Badge className="w-full justify-center bg-green-950 text-green-400 border-green-800">
                  Protected Payment
                </Badge>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
