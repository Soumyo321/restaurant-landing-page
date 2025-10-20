import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(footerRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "top center",
          scrub: 1,
        },
        opacity: 1,
        y: 0,
        ease: "none",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative py-16 bg-[hsl(var(--dark-bg))] border-t border-[hsl(var(--wine)_/_0.3)]"
      style={{ opacity: 0, transform: "translateY(50px)" }}
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-playfair text-3xl font-bold text-[hsl(var(--gold))]">
              Lumière
            </h3>
            <p className="font-manrope text-[hsl(var(--cream-dark))] text-sm leading-relaxed">
              Where culinary artistry meets immersive ambiance.
            </p>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h4 className="font-manrope text-[hsl(var(--cream))] font-semibold text-lg">
              Location
            </h4>
            <p className="font-manrope text-[hsl(var(--cream-dark))] text-sm">
              123 Gourmet Avenue
              <br />
              New York, NY 10001
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-manrope text-[hsl(var(--cream))] font-semibold text-lg">
              Contact
            </h4>
            <p className="font-manrope text-[hsl(var(--cream-dark))] text-sm">
              reservations@lumiere.com
              <br />
              +1 (555) 123-4567
            </p>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-manrope text-[hsl(var(--cream))] font-semibold text-lg">
              Hours
            </h4>
            <p className="font-manrope text-[hsl(var(--cream-dark))] text-sm">
              Tue - Sat: 6pm - 11pm
              <br />
              Sunday: 5pm - 10pm
              <br />
              Monday: Closed
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[hsl(var(--wine)_/_0.2)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-manrope text-[hsl(var(--cream-dark))] text-sm">
            © 2025 Lumière. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="font-manrope text-[hsl(var(--cream-dark))] hover:text-[hsl(var(--gold))] text-sm transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-manrope text-[hsl(var(--cream-dark))] hover:text-[hsl(var(--gold))] text-sm transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
