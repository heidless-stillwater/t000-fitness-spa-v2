import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { Logo } from './Logo';

export default function ContactSection() {
  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5 text-accent" />,
      text: '1234 567 890',
      href: 'tel:1234567890',
    },
    {
      icon: <Mail className="w-5 h-5 text-accent" />,
      text: 'test@test.com',
      href: 'mailto:test@test.com',
    },
    {
      icon: <Globe className="w-5 h-5 text-accent" />,
      text: 'website.com',
      href: 'https://website.com',
    },
    {
      icon: <MapPin className="w-5 h-5 text-accent" />,
      text: 'Woodberry Down, London N4 2TG',
      href: 'https://www.google.com/maps/search/?api=1&query=Woodberry+Down,+London+N4+2TG',
    },
  ];

  return (
    <footer id="contact" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Ready to Start Your Journey?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Get in touch today to schedule your first session or to ask any questions you might have.
          </p>
        </div>

        <div className="max-w-md mx-auto space-y-4">
          {contactInfo.map((item, index) => (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-4 p-4 rounded-lg bg-background hover:bg-card hover:shadow-md transition-shadow"
            >
              {item.icon}
              <span className="text-foreground">{item.text}</span>
            </a>
          ))}
        </div>
        
        <div className="mt-16 pt-8 border-t border-border text-center text-muted-foreground">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Logo />
            <span className="text-lg font-bold text-primary">CoachSite AI</span>
          </div>
          <p>&copy; {new Date().getFullYear()} CoachSite AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
