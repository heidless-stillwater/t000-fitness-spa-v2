import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Users, HeartPulse, UtensilsCrossed, Check } from 'lucide-react';
import type { ReactNode } from 'react';

interface Service {
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
}

const services: Service[] = [
  {
    icon: <HeartPulse className="w-10 h-10 text-primary" />,
    title: '1-on-1 Personal Training',
    description: 'A fully personalized training experience tailored to your specific goals and needs.',
    features: ['Custom Workout Plan', 'Weekly Check-ins', 'Performance Tracking', 'Direct Support'],
  },
  {
    icon: <Users className="w-10 h-10 text-primary" />,
    title: 'Group Fitness Classes',
    description: 'Join a motivated community in high-energy classes designed for all fitness levels.',
    features: ['Variety of Classes', 'Flexible Schedule', 'Community Motivation', 'Expert Instruction'],
  },
  {
    icon: <UtensilsCrossed className="w-10 h-10 text-primary" />,
    title: 'Nutrition Coaching',
    description: 'Fuel your body for success with expert guidance on diet and healthy eating habits.',
    features: ['Personalized Meal Plans', 'Habit Coaching', 'Supplement Guidance', 'Recipe Ideas'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from a range of services designed to help you succeed on your fitness journey, no matter your starting point.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col shadow-lg hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-secondary rounded-full mb-4">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <Check className="w-5 h-5 mr-2 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
