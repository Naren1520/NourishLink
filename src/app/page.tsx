
"use client";

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { RoleCard } from '@/components/RoleCard';
import { Button } from '@/components/ui/button';
import { Building2, Truck, Users, Package2, ArrowRight, Leaf, HandHelping } from 'lucide-react';

export default function LoginPage() {
  const searchParams = useSearchParams();
  const showRolesParam = searchParams.get('showRoles');

  // Initialize showContent based on the query parameter
  // If showRoles=true is in URL, start with content shown
  const [showContent, setShowContent] = useState(showRolesParam === 'true');

  useEffect(() => {
    // If the query param is present and we haven't shown content yet, show it.
    if (showRolesParam === 'true' && !showContent) {
      setShowContent(true);
    }
  }, [showRolesParam, showContent]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-background to-muted/50 p-6 overflow-hidden">
      {/* Header: Adjusts margin when content is shown */}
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

      {/* Get Started Button Container - Animates out */}
      <div
        className={`
          text-center
          transition-all duration-300 ease-out
          ${showContent
            ? 'opacity-0 scale-90 -translate-y-4 max-h-0 pointer-events-none mb-0'
            : 'opacity-100 scale-100 translate-y-0 max-h-40 mb-8 sm:mb-12'
          }
        `}
        style={{ overflow: 'hidden' }} // Important for max-h transition to collapse space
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

      {/* Roles Section - Animates in */}
      <div
        className={`
          w-full max-w-7xl 
          transform transition-all duration-700 ease-in-out
          ${showContent
            ? 'opacity-100 translate-y-0 delay-150 max-h-[90vh] sm:max-h-[700px]' // Max height for content
            : 'opacity-0 translate-y-10 pointer-events-none max-h-0' // Start hidden and below, collapse space
          }
        `}
        style={{ overflow: 'hidden' }} // For max-h transition and to contain content
      >
        {/* Content is conditionally rendered to ensure it's not in DOM until needed,
            but parent div handles animation. */}
        {showContent && (
          <main className="w-full">
            <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-center mb-6 sm:mb-8 text-foreground">
              Choose Your Role
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 sm:gap-8">
              <RoleCard
                icon={Building2}
                title="Event Organiser"
                description="Manage leftover food from your events and connect with collectors."
                link="/organizer/dashboard"
                className="bg-card"
              />
              <RoleCard
                icon={Truck}
                title="Food Collector"
                description="Collect surplus food and link with recipients or manufacturers."
                link="/collector/dashboard"
                className="bg-card"
              />
              <RoleCard
                icon={Users}
                title="Food Recipient"
                description="Find and receive available food donations in your area."
                link="/recipient/dashboard"
                className="bg-card"
              />
              <RoleCard
                icon={Leaf}
                title="Organic Manurer"
                description="Transform 2-day-old food and waste into valuable organic manure."
                link="/manurer/dashboard"
                className="bg-card"
              />
              <RoleCard
                icon={HandHelping}
                title="Volunteer"
                description="Collect food donations and distribute them to those in need."
                link="/volunteer/dashboard"
                className="bg-card lg:col-span-1 xl:col-auto sm:col-span-2" 
              />
            </div>
          </main>
        )}
      </div>

      {/* Footer - Animates in with content */}
      <footer
        className={`
          mt-auto pt-6 sm:pt-8 text-center text-muted-foreground
          transform transition-all duration-700 ease-in-out
          ${showContent
            ? 'opacity-100 translate-y-0 delay-150'
            : 'opacity-0 translate-y-10 pointer-events-none'
          }
        `}
      >
        <p>&copy; {new Date().getFullYear()} Food Linker. All rights reserved.</p>
      </footer>
    </div>
  );
}
