import { RoleCard } from '@/components/RoleCard';
import { Building2, Truck, Users, Package2 } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-background to-muted/50 p-6">
      <header className="mb-12 text-center">
        <div className="inline-flex items-center gap-3 mb-4">
          <Package2 className="h-16 w-16 text-primary" />
          <h1 className="font-headline text-6xl font-bold text-primary">Food Linker</h1>
        </div>
        <p className="font-headline text-3xl text-foreground">Save Food. Share Hope.</p>
      </header>

      <main className="w-full max-w-5xl">
        <h2 className="font-headline text-3xl font-semibold text-center mb-8 text-foreground">Choose Your Role</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <RoleCard
            icon={Building2}
            title="Event Organiser"
            description="Manage leftover food from your events and connect with collectors."
            link="/organizer/dashboard"
            className="bg-card"
          />
          <RoleCard
            icon={Truck}
            title="Waste Food Collector"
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
        </div>
      </main>

      <footer className="mt-12 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Food Linker. All rights reserved.</p>
      </footer>
    </div>
  );
}
