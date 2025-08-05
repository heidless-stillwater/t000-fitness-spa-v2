import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <Card className="rounded-xl shadow-2xl overflow-hidden w-full max-w-md">
              <Image
                src="https://placehold.co/600x750.png"
                alt="Fitness Coach"
                width={600}
                height={750}
                className="object-cover"
                data-ai-hint="fitness coach"
              />
            </Card>
          </div>
          <div className="space-y-6">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
              Meet Your Coach
            </h2>
            <p className="text-lg text-muted-foreground">
              With over a decade of experience in personal training and a passion for holistic wellness, I'm dedicated to empowering you to become the strongest, healthiest version of yourself. My approach combines proven workout strategies with personalized nutrition advice to create a sustainable path to your fitness goals.
            </p>
            <p className="text-lg text-muted-foreground">
              I believe fitness is a journey, not a destination. Together, we'll build a foundation of strength, confidence, and well-being that lasts a lifetime.
            </p>
            <Button size="lg" asChild>
              <a href="#contact">Learn More</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
