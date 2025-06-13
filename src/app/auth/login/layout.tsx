
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login | Food Linker',
  description: 'Login to your Food Linker account.',
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gradient-to-br from-background via-muted/50 to-background p-4">
       <main className="flex-1 flex flex-col items-center justify-center w-full">
        {children}
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        Food Linker &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
