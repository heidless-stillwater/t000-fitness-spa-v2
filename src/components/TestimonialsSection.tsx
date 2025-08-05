import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah L.',
    avatar: 'SL',
    image: 'https://placehold.co/100x100.png',
    title: 'Life-changing results!',
    quote: "I've never felt stronger or more confident. The personalized plan was a game-changer and fit perfectly into my busy schedule. Highly recommend!",
  },
  {
    name: 'Mike P.',
    avatar: 'MP',
    image: 'https://placehold.co/100x100.png',
    title: 'Finally seeing progress',
    quote: "After years of trying different gyms, I'm finally seeing real, sustainable progress. The combination of workout and nutrition coaching made all the difference.",
  },
  {
    name: 'Jessica D.',
    avatar: 'JD',
    image: 'https://placehold.co/100x100.png',
    title: 'Supportive and motivating',
    quote: 'The community is amazing, and my coach is incredibly supportive. They push me to be my best while understanding my limits. It’s the perfect balance.',
  },
    {
    name: 'David R.',
    avatar: 'DR',
    image: 'https://placehold.co/100x100.png',
    title: 'Exceeded all expectations',
    quote: 'The AI tips are surprisingly accurate and helpful for my daily motivation. This service has exceeded all my expectations. Worth every penny.',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from real people who transformed their lives with us.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-1">
                  <Card className="h-full flex flex-col justify-between shadow-lg">
                    <CardContent className="p-6 text-center flex flex-col items-center">
                        <Quote className="w-10 h-10 text-primary/20 mb-4 transform -scale-x-100" />
                        <p className="mb-4 text-muted-foreground italic">"{testimonial.quote}"</p>
                        <div className='flex items-center gap-4 mt-auto pt-4 border-t w-full justify-center'>
                             <Avatar>
                                <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person portrait" />
                                <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold text-primary">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                            </div>
                        </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
