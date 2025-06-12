
import Link from 'next/link';
import { Package2, Home, Users, Truck, Building2, Sparkles, Leaf, HandHelping, PawPrint } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Package2 className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">Food Linker</span>
        </Link>
        <nav className="flex items-center gap-1 text-xs sm:text-sm lg:gap-2 flex-wrap justify-end">
          <Link href="/?showRoles=true" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1">
            <Home className="h-4 w-4" /> Login
          </Link>
          <Link href="/organizer/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1">
            <Building2 className="h-4 w-4" /> Organizer
          </Link>
          <Link href="/collector/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1">
            <Truck className="h-4 w-4" /> Collector
          </Link>
          <Link href="/recipient/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1">
            <Users className="h-4 w-4" /> Recipient
          </Link>
          <Link href="/manurer/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1">
            <Leaf className="h-4 w-4" /> Manurer
          </Link>
          <Link href="/volunteer/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1">
            <HandHelping className="h-4 w-4" /> Volunteer
          </Link>
          <Link href="/animal-husbandry/dashboard" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1">
            <PawPrint className="h-4 w-4" /> Animal Husbandry
          </Link>
          <Link href="/waste-suggestion" className="text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1">
            <Sparkles className="h-4 w-4" /> AI Suggestion
          </Link>
        </nav>
      </div>
    </header>
  );
}
