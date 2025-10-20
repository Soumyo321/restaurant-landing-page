import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: gallery1, span: "md:col-span-2" },
  { src: dish1, span: "" },
  { src: dish2, span: "" },
  { src: gallery2, span: "md:col-span-2" },
];

export const Gallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        scale: 0.8,
        duration: 1,
        ease: "back.out(1.7)",
      });

      // Image parallax effects
      const images = gridRef.current?.querySelectorAll(".gallery-image");
      images?.forEach((img, index) => {
        gsap.from(img, {
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
          y: index % 2 === 0 ? 50 : -50,
          opacity: 0.5,
          ease: "none",
        });

        // Hover animation
        img.addEventListener("mouseenter", () => {
          gsap.to(img, {
            scale: 1.05,
            duration: 0.6,
            ease: "power2.out",
          });
        });

        img.addEventListener("mouseleave", () => {
          gsap.to(img, {
            scale: 1,
            duration: 0.6,
            ease: "power2.out",
          });
        });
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
        <h2
          ref={titleRef}
          className="font-playfair text-5xl md:text-6xl font-bold text-[hsl(var(--wine))] text-center mb-16"
        >
          Moments in Time
        </h2>

        <div
          ref={gridRef}
          className="grid md:grid-cols-3 gap-4 max-w-6xl mx-auto"
        >
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`gallery-image relative h-80 ${image.span} rounded-2xl overflow-hidden shadow-[var(--shadow-card)] cursor-pointer`}
            >
              <img
                src={image.src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(0_0%_8%_/_0.5)] to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
