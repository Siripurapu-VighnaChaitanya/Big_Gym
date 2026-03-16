"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const heroText1Ref = useRef<HTMLSpanElement>(null);
  const heroText2Ref = useRef<HTMLSpanElement>(null);
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Preload images once
  useEffect(() => {
    const frameCount = 208;
    const currentFrame = (index: number) =>
      `/hero_section_anamation_frames/all_frames/ezgif-frame-${(index + 1)
        .toString()
        .padStart(3, "0")}.jpg`;

    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        // Trigger loading state after first 10 frames for faster initial display
        if (loadedCount === 10) setIsLoaded(true);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    if (!isLoaded || !images.length) return;

    const ctx = gsap.context(() => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context) return;

      canvas.width = 1920;
      canvas.height = 1080;

      const imageSeq = { frame: 0 };

      const render = () => {
        const img = images[imageSeq.frame];
        if (!img) return;
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;
        
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(
          img,
          0, 0, img.width, img.height,
          centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
        );
        context.fillStyle = "rgba(0, 0, 0, 0.4)";
        context.fillRect(0, 0, canvas.width, canvas.height);
      };

      // Initial render
      render();

      // Scroll Animation
      gsap.to(imageSeq, {
        frame: images.length - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=300%",
          scrub: 0.5,
          onUpdate: render,
        }
      });

      // Text animation - slightly faster starts
      const tl = gsap.timeline();
      tl.to([heroText1Ref.current, heroText2Ref.current], {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2, // Reduced delay
      }).to(heroCtaRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      }, "-=0.4");

      // Fade out on scroll
      gsap.to(heroContentRef.current, {
        opacity: 0,
        y: -50,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isLoaded, images]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-black">
      {/* Sticky container replacement for GSAP Pinning */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />
        
        <div ref={heroContentRef} className="hero-content absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-4">
          <h1 className="text-5xl md:text-8xl font-bebas tracking-wide text-white uppercase drop-shadow-2xl mb-6">
            <span ref={heroText1Ref} className="block opacity-0 translate-y-8">Transform Your Body.</span>
            <span ref={heroText2Ref} className="block opacity-0 translate-y-8 text-accent">Transform Your Life.</span>
          </h1>
          <div ref={heroCtaRef} className="flex gap-4 opacity-0 translate-y-8">
            <Button asChild size="lg">
              <Link href="/register">Join Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pricing">View Plans</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
