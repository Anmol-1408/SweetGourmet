"use client";

import { useState, useEffect } from "react";
import { Timer } from "lucide-react";

interface DealCountdownProps {
  endDate: string | null;
}

const DealCountdown = ({ endDate }: DealCountdownProps) => {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const parsedEndDate = endDate ? Date.parse(endDate) : Number.NaN;
  const hasValidEndDate = Number.isFinite(parsedEndDate);

  useEffect(() => {
    if (!hasValidEndDate) {
      setSecondsLeft(null);
      return;
    }

    const updateCountdown = () => {
      setSecondsLeft(
        Math.max(0, Math.ceil((parsedEndDate - Date.now()) / 1000))
      );
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [hasValidEndDate, parsedEndDate]);

  const timeLeft =
    secondsLeft === null
      ? null
      : {
          days: Math.floor(secondsLeft / 86400),
          hours: Math.floor((secondsLeft % 86400) / 3600),
          minutes: Math.floor((secondsLeft % 3600) / 60),
          seconds: secondsLeft % 60,
        };

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center bg-white rounded-lg p-2 sm:p-3 shadow-md border">
      <span className="text-lg sm:text-2xl md:text-3xl font-bold text-shop_dark_green">
        {value.toString().padStart(2, "0")}
      </span>
      <span className="text-xs sm:text-sm text-gray-600 font-medium">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <div className="flex items-center gap-1 sm:gap-2 text-white">
        <Timer className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="text-sm sm:text-base font-semibold">
          {!endDate
            ? "Deal timer not set:"
            : !hasValidEndDate
              ? "Deal timer unavailable:"
              : secondsLeft === null
                ? "Loading deal timer:"
                : secondsLeft === 0
                  ? "Deal has ended:"
                  : "Deal Ends In:"}
        </span>
      </div>
      {timeLeft ? (
        <div className="grid grid-cols-4 gap-1 sm:gap-2">
          <TimeUnit value={timeLeft.days} label="Days" />
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <TimeUnit value={timeLeft.minutes} label="Mins" />
          <TimeUnit value={timeLeft.seconds} label="Secs" />
        </div>
      ) : null}
    </div>
  );
};

export default DealCountdown;
