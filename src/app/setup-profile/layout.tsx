
import type { Metadata } from 'next';
import { AppHeader } from '@/components/AppHeader'; // Optional: if you want a consistent header

export const metadata: Metadata = {
  title: 'Setup Profile | Food Linker',
  description: 'Enter your details to get started with Food Linker.',
};

export default function SetupProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* <AppHeader /> You can uncomment this if you want the global app header here */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6">
        {children}
      </main>
      <footer className="py-4 sm:py-6 px-4 sm:px-6 text-center text-sm text-muted-foreground">
        Food Linker &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
