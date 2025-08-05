import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      className="relative flex items-center justify-center h-[calc(100vh-4rem)] bg-cover bg-center"
      style={{ backgroundImage: 'url(https://placehold.co/1920x1080.png)' }}
      data-ai-hint="fitness workout"
    >
      <div className="absolute inset-0 bg-primary/30 mix-blend-multiply"></div>
      <div className="relative container mx-auto px-4 text-center text-primary-foreground z-10">
        <div className="bg-black/40 p-8 rounded-xl backdrop-blur-sm max-w-4xl mx-auto">
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold leading-tight tracking-tight drop-shadow-md">
            Unlock Your True Potential
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl font-light drop-shadow">
            Personalized fitness coaching powered by AI. Achieve your goals faster with a plan built just for you.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90" asChild>
              <a href="#services">
                Explore Services
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <a href="#contact">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
