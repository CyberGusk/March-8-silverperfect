
import { FallingParticles } from "@/components/FallingParticles";
import { GreetingCard } from "@/components/GreetingCard";

export default function Home() {
  return (
    <main className="min-h-screen w-full relative overflow-hidden flex items-center justify-center py-10 md:py-20">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary rounded-full blur-[120px]" />
      </div>

      <FallingParticles />
      <GreetingCard />
      
      <footer className="fixed bottom-4 left-0 w-full text-center z-20">
        <p className="text-xs text-muted-foreground/60 font-medium">
          Мартын 8 - Хайрт Силверперфектэд зориулан бүтээв
        </p>
      </footer>
    </main>
  );
}
