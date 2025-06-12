
import { AppHeader } from '@/components/AppHeader';
import { WasteSuggestionForm } from '@/components/waste-suggestion/WasteSuggestionForm';

export default function WasteSuggestionPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-4 sm:p-6 md:p-10 flex items-center justify-center">
        <WasteSuggestionForm />
      </main>
      <footer className="py-4 sm:py-6 px-4 sm:px-6 text-center text-sm text-muted-foreground">
        Food Linker &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
