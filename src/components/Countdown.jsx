import { useEffect, useState } from "react";

function Countdown() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown-overlay">
      <div className="countdown-number">
        {count > 0 ? count : "📸"}
      </div>
    </div>
  );
}

export default Countdown;