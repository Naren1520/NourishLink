
import type { Metadata } from 'next';
import { Package2 } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Setup Profile | Food Linker',
  description: 'Complete your profile setup for Food Linker.',
};

export default function SetupProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gradient-to-br from-background via-muted/50 to-background p-4">
      <Link href="/" className="inline-flex items-center justify-center gap-2 mb-6 sm:mb-8">
          <Package2 className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-bold text-primary">Food Linker</h1>
      </Link>
      <main className="flex-1 flex flex-col items-center justify-start w-full">
        {children}
      </main>
      <footer className="py-4 mt-auto text-center text-sm text-muted-foreground">
        Food Linker &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
