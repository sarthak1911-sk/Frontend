import { useEffect, useState } from "react";

export default function Dateapp() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [startTime] = useState(Date.now()); // when page loaded

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Calculate elapsed seconds since page load
  const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">⏰ Live Clock</h1>
      <p className="text-lg">
        Current Time: {currentTime.toLocaleTimeString()}
      </p>
      <p className="text-lg mt-2">
        You opened this page {elapsedSeconds} seconds ago
      </p>
    </div>
  );
}
