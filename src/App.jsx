import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const canvasRef = useRef(null);
  const frames = { currentIndex: 0, maxIndex: 414 };
  const images = [];
  let imagesLoaded = 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    function preloadImages() {
      for (let i = 1; i <= frames.maxIndex; i++) {
        const imageUrl = `/frames/frame_${i.toString().padStart(4, "0")}.jpg`;
        const img = new Image();
        img.src = imageUrl;
        img.onload = () => {
          imagesLoaded++;
          if (imagesLoaded === frames.maxIndex) {
            loadImage(frames.currentIndex);
            startAnimation();
          }
        };
        images.push(img);
      }
    }

    function loadImage(index) {
      if (index >= 0 && index <= frames.maxIndex) {
        const img = images[index];
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const scaleX = canvas.width / img.width;
        const scaleY = canvas.height / img.height;
        const scale = Math.max(scaleX, scaleY);

        const newWidth = img.width * scale;
        const newHeight = img.height * scale;
        const offsetX = (canvas.width - newWidth) / 2;
        const offsetY = (canvas.height - newHeight) / 2;

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.drawImage(img, offsetX, offsetY, newWidth, newHeight);
        frames.currentIndex = index;
      }
    }

    function startAnimation() {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".parent",
            start: "top top",
            scrub: 6,
          },
        })
        .to(frames, {
          currentIndex: frames.maxIndex,
          onUpdate: () => {
            loadImage(Math.floor(frames.currentIndex));
          },
        });
    }

    preloadImages();
  }, []);

  return (
    <div className="w-full bg-zinc-900" id="div1">
      <div
        className="parent relative top-0 left-0 w-full h-[2000vh] can"
        id="div2"
      >
        <div className="w-full sticky top-0 left-0 h-screen" id="div3">
          <canvas
            ref={canvasRef}
            className="w-full h-screen"
            id="frame"
          ></canvas>
        </div>
      </div>
    </div>
  );
};

export default App;
