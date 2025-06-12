
import Link from 'next/link';
import { Package2, Home, Users, Truck, Building2, Sparkles, Leaf, HandHelping, PawPrint } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-auto min-h-16 flex-col items-center justify-between py-2 sm:flex-row sm:py-0">
        <Link href="/" className="flex items-center gap-2 mb-2 sm:mb-0">
          <Package2 className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">Food Linker</span>
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:gap-x-1 sm:text-sm lg:gap-x-2">
          <Link href="/?showRoles=true" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1 p-1 rounded-md hover:bg-accent/50">
            <Home className="h-3 w-3 sm:h-4 sm:w-4" /> Login
          </Link>
          <Link href="/organizer/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1 p-1 rounded-md hover:bg-accent/50">
            <Building2 className="h-3 w-3 sm:h-4 sm:w-4" /> Organizer
          </Link>
          <Link href="/collector/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1 p-1 rounded-md hover:bg-accent/50">
            <Truck className="h-3 w-3 sm:h-4 sm:w-4" /> Collector
          </Link>
          <Link href="/recipient/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1 p-1 rounded-md hover:bg-accent/50">
            <Users className="h-3 w-3 sm:h-4 sm:w-4" /> Recipient
          </Link>
          <Link href="/manurer/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1 p-1 rounded-md hover:bg-accent/50">
            <Leaf className="h-3 w-3 sm:h-4 sm:w-4" /> Manurer
          </Link>
          <Link href="/volunteer/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1 p-1 rounded-md hover:bg-accent/50">
            <HandHelping className="h-3 w-3 sm:h-4 sm:w-4" /> Volunteer
          </Link>
          <Link href="/animal-husbandry/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1 p-1 rounded-md hover:bg-accent/50">
            <PawPrint className="h-3 w-3 sm:h-4 sm:w-4" /> Animal Husbandry
          </Link>
          <Link href="/waste-suggestion" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1 p-1 rounded-md hover:bg-accent/50">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" /> AI Suggestion
          </Link>
        </nav>
      </div>
    </header>
  );
}
