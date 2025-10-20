import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import chefImage from "@/assets/chef-portrait.jpg";

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image parallax
      gsap.to(imageRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        y: -80,
        ease: "none",
      });

      // Text reveal animation
      gsap.from(textRef.current?.children || [], {
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-[hsl(var(--cream))] overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div
            ref={imageRef}
            className="relative h-[600px] rounded-2xl overflow-hidden shadow-[var(--shadow-elegant)]"
          >
            <img
              src={chefImage}
              alt="Chef portrait"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(0_0%_8%_/_0.4)] to-transparent" />
          </div>

          {/* Text Content */}
          <div ref={textRef} className="space-y-6">
            <h2 className="font-playfair text-5xl md:text-6xl font-bold text-[hsl(var(--wine))] leading-tight">
              Culinary Excellence
            </h2>
            <div className="w-24 h-1 bg-[hsl(var(--gold))]" />
            <p className="font-manrope text-lg text-[hsl(var(--foreground)_/_0.8)] leading-relaxed">
              At Lumière, we believe dining is an art form. Our Chef brings over
              20 years of Michelin-starred experience to craft dishes that
              transcend the ordinary.
            </p>
            <p className="font-manrope text-lg text-[hsl(var(--foreground)_/_0.8)] leading-relaxed">
              Each plate tells a story—a harmonious blend of tradition and
              innovation, locally sourced ingredients, and culinary techniques
              perfected over decades.
            </p>
            <p className="font-manrope text-lg text-[hsl(var(--foreground)_/_0.8)] leading-relaxed">
              We invite you to experience more than a meal. This is an immersive
              journey where every sense is engaged, every moment curated with
              intention.
            </p>
            <div className="pt-4">
              <p className="font-playfair text-2xl text-[hsl(var(--wine))] italic">
                "Cuisine is the language of love and memory."
              </p>
              <p className="font-manrope text-sm text-[hsl(var(--muted-foreground))] mt-2">
                — Chef Alexandre Beaumont
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
