
"use client";

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation'; // Import useRouter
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
  const router = useRouter(); // Initialize useRouter
  const showRolesParam = searchParams.get('showRoles');

  const [showContent, setShowContent] = useState(showRolesParam === 'true');

  useEffect(() => {
    if (showRolesParam === 'true' && !showContent) {
      setShowContent(true);
    }
  }, [showRolesParam, showContent]);

  const handleGetStarted = () => {
    router.push('/setup-profile'); // Navigate to the new setup-profile page
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center z-[-20]"
        style={{ backgroundImage: "url('https://placehold.co/1920x1080/000000/000000.png')" }}
        data-ai-hint="black background"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-muted/80 z-[-10]" />
      
      <header
        className={`text-center transition-all duration-500 ease-in-out
          ${showContent 
            ? 'mb-4 sm:mb-8'  // Margin for header when roles are shown
            : 'flex flex-col justify-center flex-grow' // Header itself grows and centers its content vertically
          }
        `}
      >
        <div> {/* This div ensures the logo group is treated as a single block for flex centering */}
          <div className="inline-flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Package2 className="h-10 w-10 sm:h-12 md:h-16 md:w-16 text-primary" />
            <h1 className="font-headline text-3xl sm:text-4xl md:text-6xl font-bold text-primary">Food Linker</h1>
          </div>
          <p className="font-headline text-lg sm:text-xl md:text-3xl text-foreground">Save Food. Share Hope.</p>
        </div>
      </header>

      <div
        className={`
          text-center
          transition-all duration-300 ease-out
          ${showContent
            ? 'opacity-0 scale-90 -translate-y-4 max-h-0 pointer-events-none mb-0'
            : 'opacity-100 scale-100 translate-y-0 max-h-40 mt-12 mb-10' // mt-12 for space from centered logo, mb-10 for space below button
          }
        `}
        style={{ overflow: 'hidden' }}
      >
        <Button
          size="lg"
          onClick={handleGetStarted} // Updated onClick handler
          className="font-headline text-md sm:text-lg md:text-xl px-5 py-3 sm:px-6 sm:py-4 md:px-8 md:py-6 shadow-lg"
          aria-label="Get started with Food Linker"
        >
          Get Started <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
        </Button>
      </div>

      <div
        className={`
          w-full max-w-7xl
          transition-[max-height,opacity] duration-500 ease-in-out
          ${showContent
            ? 'opacity-100 delay-100 max-h-[150vh] sm:max-h-[90vh] md:max-h-[800px]'
            : 'opacity-0 max-h-0 pointer-events-none'
          }
        `}
        style={{ overflow: 'hidden' }}
      >
        {showContent && (
          <main className="w-full">
            <h2 className="font-headline text-xl sm:text-2xl md:text-3xl font-semibold text-center mb-4 sm:mb-6 md:mb-8 text-foreground
                           transform transition-all duration-500 ease-out ${showContent ? 'opacity-100 translate-y-0 delay-[100ms]' : 'opacity-0 translate-y-4'}">
              Choose Your Role
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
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
          mt-auto pt-4 sm:pt-6 md:pt-8 text-center text-foreground/80 text-sm sm:text-base
          transform transition-all duration-500 ease-in-out
          ${showContent
            ? 'opacity-100 translate-y-0 delay-[600ms]'
            : 'opacity-0 translate-y-10 pointer-events-none' // Still hidden in initial view
          }
        `}
      >
        <p>&copy; {new Date().getFullYear()} Food Linker. All rights reserved.</p>
      </footer>
    </div>
  );
}
