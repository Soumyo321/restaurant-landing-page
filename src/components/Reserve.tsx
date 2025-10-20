import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export const Reserve = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current?.children || [], {
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });

      // Background parallax
      gsap.to(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        backgroundPosition: "50% 100%",
        ease: "none",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-[hsl(var(--dark-bg))] overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(135deg, hsl(0 60% 30% / 0.9), hsl(0 0% 8% / 0.95))`,
        backgroundPosition: "50% 0%",
      }}
    >
      <div className="container mx-auto px-6">
        <div
          ref={contentRef}
          className="max-w-3xl mx-auto text-center space-y-8"
        >
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-[hsl(var(--cream))]">
            Reserve Your Experience
          </h2>
          <div className="w-32 h-1 bg-[hsl(var(--gold))] mx-auto" />
          <p className="font-manrope text-xl text-[hsl(var(--cream-dark))] leading-relaxed max-w-2xl mx-auto">
            Secure your table at Lumière and prepare for an unforgettable evening.
            Limited seating ensures an intimate, personalized experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button
              size="lg"
              className="bg-[hsl(var(--gold))] hover:bg-[hsl(var(--gold-dark))] text-[hsl(var(--dark-bg))] px-10 py-6 text-lg font-bold transition-all duration-500 hover:scale-105 animate-glow"
            >
              Book Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[hsl(var(--cream))] text-[hsl(var(--cream))] hover:bg-[hsl(var(--cream)_/_0.1)] hover:border-[hsl(var(--gold))] px-10 py-6 text-lg font-semibold transition-all duration-500 hover:scale-105"
            >
              Contact Us
            </Button>
          </div>

          <div className="pt-12 grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <p className="font-playfair text-3xl font-bold text-[hsl(var(--gold))]">
                Tue - Sat
              </p>
              <p className="font-manrope text-[hsl(var(--cream-dark))]">
                6:00 PM - 11:00 PM
              </p>
            </div>
            <div className="space-y-2">
              <p className="font-playfair text-3xl font-bold text-[hsl(var(--gold))]">
                Sunday
              </p>
              <p className="font-manrope text-[hsl(var(--cream-dark))]">
                5:00 PM - 10:00 PM
              </p>
            </div>
            <div className="space-y-2">
              <p className="font-playfair text-3xl font-bold text-[hsl(var(--gold))]">
                Monday
              </p>
              <p className="font-manrope text-[hsl(var(--cream-dark))]">Closed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
