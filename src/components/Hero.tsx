import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-restaurant.jpg";

export const Hero = () => {

  return (
    <section
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(0_0%_8%_/_0.7)] via-[hsl(0_60%_30%_/_0.5)] to-[hsl(0_0%_8%_/_0.9)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <h1 className="font-playfair text-6xl md:text-8xl font-bold text-[hsl(var(--cream))] mb-6 tracking-tight">
          Lumière
        </h1>
        <p className="font-manrope text-xl md:text-2xl text-[hsl(var(--cream-dark))] mb-8 max-w-2xl mx-auto leading-relaxed">
          An immersive journey through taste, ambiance, and artistry
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            size="lg"
            className="bg-[hsl(var(--wine))] hover:bg-[hsl(var(--wine-light))] text-[hsl(var(--cream))] px-8 py-6 text-lg font-semibold transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_hsl(45_80%_55%_/_0.4)]"
          >
            Reserve Your Table
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-[hsl(var(--gold))] text-[hsl(var(--gold))] hover:bg-[hsl(var(--gold)_/_0.1)] hover:border-[hsl(var(--gold-dark))] px-8 py-6 text-lg font-semibold transition-all duration-500 hover:scale-105"
          >
            View Menu
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[hsl(var(--gold))] rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-[hsl(var(--gold))] rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};
