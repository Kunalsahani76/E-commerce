import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { ArrowRight, Tag } from 'lucide-react';

export function PromoBanner() {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="deals" className="bg-gradient-to-br from-destructive via-red-600 to-orange-500 py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          {/* Left Content */}
          <div className="text-center text-white lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
              <Tag className="h-5 w-5" />
              <span className="font-semibold">Limited Time Offer</span>
            </div>
            
            <h2 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl">
              Mega Appliance Sale
            </h2>
            
            <p className="mb-6 text-xl text-white/90 md:text-2xl">
              Save Up to <span className="font-bold text-yellow-300">40% OFF</span> on Selected Items
            </p>

            <Button size="lg" className="gap-2 bg-white text-destructive hover:bg-gray-100">
              Shop Now
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Countdown Timer */}
          <div className="flex flex-col items-center gap-6">
            <div className="text-center text-white">
              <p className="mb-2 text-lg font-semibold">Offer Ends In:</p>
            </div>
            
            <div className="flex gap-3 sm:gap-4">
              <div className="flex flex-col items-center justify-center rounded-xl bg-white/20 p-4 backdrop-blur-sm sm:h-24 sm:w-24">
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  {String(timeLeft.days).padStart(2, '0')}
                </div>
                <div className="text-xs text-white/80 sm:text-sm">Days</div>
              </div>
              
              <div className="flex flex-col items-center justify-center rounded-xl bg-white/20 p-4 backdrop-blur-sm sm:h-24 sm:w-24">
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <div className="text-xs text-white/80 sm:text-sm">Hours</div>
              </div>
              
              <div className="flex flex-col items-center justify-center rounded-xl bg-white/20 p-4 backdrop-blur-sm sm:h-24 sm:w-24">
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <div className="text-xs text-white/80 sm:text-sm">Minutes</div>
              </div>
              
              <div className="flex flex-col items-center justify-center rounded-xl bg-white/20 p-4 backdrop-blur-sm sm:h-24 sm:w-24">
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <div className="text-xs text-white/80 sm:text-sm">Seconds</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
