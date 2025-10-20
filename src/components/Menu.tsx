import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import heroRestaurant from "@/assets/hero-restaurant.jpg";

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
  {
    name: "Pan-Seared Scallops",
    description: "With truffle risotto, microgreens, and saffron reduction",
    price: "$42",
    image: dish1,
  },
  {
    name: "Deconstructed Tart",
    description: "Gold leaf, berry compote, vanilla crème, and shortbread",
    price: "$28",
    image: dish2,
  },
  {
    name: "Coastal Prawns",
    description: "Herb-crusted, cauliflower purée, and beurre blanc",
    price: "$38",
    image: dish3,
  },
  {
    name: "Garden Reverie",
    description: "Heirloom greens, edible florals, and citrus mist",
    price: "$24",
    image: gallery1,
  },
  {
    name: "Velvet Chocolate Torte",
    description: "Single-origin cacao, sea salt, and burnt orange",
    price: "$31",
    image: gallery2,
  },
  {
    name: "Cellar Reserve Platter",
    description: "Cured accents, aged cheese, and seasonal pairings",
    price: "$46",
    image: heroRestaurant,
  },
];

export const Menu = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;

      if (!track || !section) return;

      // Title fade-in
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 60,
        duration: 0.9,
        ease: "power3.out",
      });

      // Horizontal scrub: slide cards sideways like GSAP showcase
      const getMaxX = () => {
        const totalScrollable = track.scrollWidth - window.innerWidth;
        return totalScrollable > 0 ? -totalScrollable : 0;
      };

      // gsap.to(track, {
      //   x: getMaxX,
      //   ease: "none",
      //   scrollTrigger: {
      //     trigger: section,
      //     start: "top top",
      //     end: () => "+=" + Math.max(track.scrollWidth - window.innerWidth, 1),
      //     scrub: 1,
      //     pin: true,
      //     anticipatePin: 1,
      //     invalidateOnRefresh: true,
      //   },
      // });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-[hsl(var(--dark-bg))] overflow-hidden"
    >
      <div className="container mx-auto px-2 ">
        <h2
          ref={titleRef}
          className="font-playfair text-5xl md:text-6xl font-bold text-[hsl(var(--cream))] text-center mb-16"
        >
          Signature Selections
        </h2>

        <div
          ref={trackRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {menuItems.map((item, index) => (
            <Card
              key={index}
              className="group relative bg-[hsl(var(--dark-surface))] border-[hsl(var(--border)_/_0.2)] overflow-hidden transition-all duration-700 hover:shadow-[0_20px_60px_hsl(45_80%_55%_/_0.3)]"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 saturate-125 contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--dark-surface))] via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
                {/* Color grading overlay (transparent -> more solid on hover) */}
                <div
                  className={
                    "absolute inset-0 pointer-events-none mix-blend-multiply transition-colors duration-700 " +
                    (index % 2 === 0
                      ? "bg-[hsl(var(--wine))]/10 group-hover:bg-[hsl(var(--wine))]/60"
                      : "bg-[hsl(var(--gold))]/15 group-hover:bg-[hsl(var(--gold))]/50")
                  }
                />
              </div>

              <div className="p-6 space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-playfair text-2xl font-semibold text-[hsl(var(--cream))] group-hover:text-[hsl(var(--gold))] transition-colors duration-500">
                    {item.name}
                  </h3>
                  <span className="font-manrope text-xl font-bold text-[hsl(var(--gold))]">
                    {item.price}
                  </span>
                </div>
                <p className="font-manrope text-[hsl(var(--cream-dark))] text-sm leading-relaxed">
                  {item.description}
                </p>

                {/* Actions */}
                <div className="mt-4 flex items-center gap-3">
                  <Button
                    className="px-4 py-2 h-10 rounded-md bg-[hsl(var(--gold))]/80 text-[hsl(var(--dark-bg))] hover:bg-[hsl(var(--gold))] transition-colors"
                  >
                    Order
                  </Button>
                  <Button
                    variant="outline"
                    className={
                      "px-4 py-2 h-10 rounded-md border text-[hsl(var(--cream))] transition-colors " +
                      (index % 2 === 0
                        ? "border-[hsl(var(--wine))]/40 bg-[hsl(var(--wine))]/20 hover:bg-[hsl(var(--wine))] hover:text-[hsl(var(--cream))]"
                        : "border-[hsl(var(--gold))]/40 bg-[hsl(var(--gold))]/15 hover:bg-[hsl(var(--gold))] hover:text-[hsl(var(--dark-bg))]")
                    }
                  >
                    Dine-in
                  </Button>
                </div>
              </div>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[hsl(var(--wine))] via-[hsl(var(--gold))] to-[hsl(var(--wine))] scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
