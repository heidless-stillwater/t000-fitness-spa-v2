import { Button } from '@/components/ui/button';

export default function CtaSection() {
  return (
    <section id="cta" className="bg-accent text-accent-foreground py-16 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">
          Transform Your Body, Transform Your Life
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg">
          Don't wait another day to start your fitness journey. With personalized plans and expert guidance, your goals are within reach.
        </p>
        <Button
          variant="secondary"
          size="lg"
          className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          asChild
        >
          <a href="#contact">Start Here</a>
        </Button>
      </div>
    </section>
  );
}
