
"use client";

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { RoleCard } from '@/components/RoleCard';
import { Button } from '@/components/ui/button';
import { Building2, Truck, Users, Package2, ArrowRight, Leaf, HandHelping, PawPrint, LucideIcon } from 'lucide-react';

interface RoleData {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
  animationDelay: string;
}

const rolesData: RoleData[] = [
  {
    icon: Building2,
    title: "Event Organiser",
    description: "Manage leftover food from your events and connect with collectors.",
    link: "/organizer/dashboard",
    animationDelay: "delay-[150ms]",
  },
  {
    icon: Truck,
    title: "Food Collector",
    description: "Collect surplus food and link with recipients or manufacturers.",
    link: "/collector/dashboard",
    animationDelay: "delay-[200ms]",
  },
  {
    icon: Users,
    title: "Food Recipient",
    description: "Find and receive available food donations in your area.",
    link: "/recipient/dashboard",
    animationDelay: "delay-[250ms]",
  },
  {
    icon: Leaf,
    title: "Organic Manurer",
    description: "Transform food waste (12+ hours old) into valuable organic manure.",
    link: "/manurer/dashboard",
    animationDelay: "delay-[300ms]",
  },
  {
    icon: HandHelping,
    title: "Volunteer",
    description: "Collect food donations and distribute them to those in need.",
    link: "/volunteer/dashboard",
    animationDelay: "delay-[350ms]",
  },
  {
    icon: PawPrint,
    title: "Animal Husbandry",
    description: "Buy food items (within 3 days of sale) for animal feed.",
    link: "/animal-husbandry/dashboard",
    animationDelay: "delay-[400ms]",
  },
];

export default function LoginPage() {
  const searchParams = useSearchParams();
  const showRolesParam = searchParams.get('showRoles');

  const [showContent, setShowContent] = useState(showRolesParam === 'true');

  useEffect(() => {
    if (showRolesParam === 'true' && !showContent) {
      setShowContent(true);
    }
  }, [showRolesParam, showContent]);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-6 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center z-[-20]"
        style={{ backgroundImage: "url('https://placehold.co/1920x1080/000000/000000.png')" }}
        data-ai-hint="black background"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-muted/80 z-[-10]" />
      
      <header
        className={`text-center transition-all duration-500 ease-in-out ${
          showContent ? 'mb-4 sm:mb-8' : 'mb-12'
        }`}
      >
        <div className="inline-flex items-center gap-3 mb-4">
          <Package2 className="h-12 w-12 sm:h-16 sm:w-16 text-primary" />
          <h1 className="font-headline text-4xl sm:text-6xl font-bold text-primary">Food Linker</h1>
        </div>
        <p className="font-headline text-xl sm:text-3xl text-foreground">Save Food. Share Hope.</p>
      </header>

      {/* Get Started Button Container */}
      <div
        className={`
          text-center
          transition-all duration-300 ease-out
          ${showContent
            ? 'opacity-0 scale-90 -translate-y-4 max-h-0 pointer-events-none mb-0'
            : 'opacity-100 scale-100 translate-y-0 max-h-40 mb-8 sm:mb-12'
          }
        `}
        style={{ overflow: 'hidden' }}
      >
        <Button
          size="lg"
          onClick={() => setShowContent(true)}
          className="font-headline text-lg sm:text-xl px-6 py-4 sm:px-8 sm:py-6 shadow-lg"
          aria-label="Get started with Food Linker"
        >
          Get Started <ArrowRight className="ml-2 h-5 w-5 sm:h-6 sm:w-6" />
        </Button>
      </div>

      {/* Roles and Footer Container */}
      <div
        className={`
          w-full max-w-7xl
          transition-[max-height,opacity] duration-500 ease-in-out
          ${showContent
            ? 'opacity-100 delay-100 max-h-[90vh] sm:max-h-[800px]' 
            : 'opacity-0 max-h-0 pointer-events-none'
          }
        `}
        style={{ overflow: 'hidden' }}
      >
        {showContent && ( // Conditionally render main content to allow transitions
          <main className="w-full">
            <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-center mb-6 sm:mb-8 text-foreground
                           transform transition-all duration-500 ease-out ${showContent ? 'opacity-100 translate-y-0 delay-[100ms]' : 'opacity-0 translate-y-4'}">
              Choose Your Role
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {rolesData.map((role) => (
                <RoleCard
                  key={role.title}
                  icon={role.icon}
                  title={role.title}
                  description={role.description}
                  link={role.link}
                  className={`bg-card/80 backdrop-blur-sm transform transition-all duration-500 ease-out ${role.animationDelay} ${showContent ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'}`}
                />
              ))}
            </div>
          </main>
        )}
      </div>

      <footer
        className={`
          mt-auto pt-6 sm:pt-8 text-center text-foreground/80
          transform transition-all duration-500 ease-in-out
          ${showContent
            ? 'opacity-100 translate-y-0 delay-[600ms]' // Delay after the last card
            : 'opacity-0 translate-y-10 pointer-events-none'
          }
        `}
      >
        <p>&copy; {new Date().getFullYear()} Food Linker. All rights reserved.</p>
      </footer>
    </div>
  );
}
