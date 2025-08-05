import React, { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';

 function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval); 
          animateOut();
          return 100;
        }
        return prev + 1;
      });
    }, 100);
  }, []);

  const animateOut = () => {
    animate({
      targets: loaderRef.current,
      translateY: '-100%',
      duration: 1000,
      easing: 'easeInOutExpo',
      complete: () => {
        loaderRef.current.style.display = 'none';
        onComplete(); // Notify App.jsx
      },
    });
  };

  return (
    <div className="loader" ref={loaderRef}>
      <div className="digit-loader">
        {String(progress).padStart(2, '0')}%
      </div>
    </div>
  );
}

export default Loader;