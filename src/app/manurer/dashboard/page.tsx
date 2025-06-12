
import { AppHeader } from '@/components/AppHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Info } from 'lucide-react';

export default function ManurerDashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Leaf className="h-10 w-10 text-primary" />
            <div>
              <h1 className="font-headline text-4xl font-bold">Organic Manurer Dashboard</h1>
              <p className="text-muted-foreground text-lg">Manage and process food waste to create organic manure.</p>
            </div>
          </div>
          
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Welcome, Organic Manurer!</CardTitle>
              <CardDescription>
                This is your hub for managing food waste intake and tracking manure production.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center p-4 bg-muted/50 rounded-lg">
                <Info className="h-6 w-6 text-accent mr-3" />
                <p className="text-sm">
                  Currently, this dashboard is a placeholder. Features for logging waste,
                  tracking processing, and managing manure inventory will be added soon.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
       <footer className="py-6 px-6 text-center text-muted-foreground">
        Food Linker &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
