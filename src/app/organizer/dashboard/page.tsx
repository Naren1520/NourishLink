
import { AppHeader } from '@/components/AppHeader';
import { FoodInputForm } from '@/components/organizer/FoodInputForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, Sparkles, Home } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function OrganizerDashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-4 sm:p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <Building2 className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              <div>
                <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold">Event Organizer Dashboard</h1>
                <p className="text-muted-foreground text-base sm:text-lg">Input details of expected leftover food from your events.</p>
              </div>
            </div>
            <Link href="/?showRoles=true" passHref>
              <Button variant="outline" className="w-full sm:w-auto">
                <Home className="mr-2 h-4 w-4" /> Back to Home
              </Button>
            </Link>
          </div>
          
          <Card className="shadow-lg mb-6 sm:mb-8">
            <CardHeader>
              <CardTitle className="font-headline text-xl sm:text-2xl">Log Leftover Food</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Provide details about the surplus food to make it available for collection.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FoodInputForm />
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl sm:text-2xl">Waste Diversion Suggestions</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Get AI-powered suggestions for recycling, composting, and connecting with organic manufacturers for your food waste.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-sm sm:text-base">
                <Link href="/waste-suggestion">
                  <Sparkles className="mr-2 h-4 w-4 sm:h-5 sm:w-5" /> Get AI Suggestions
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
       <footer className="py-4 sm:py-6 px-4 sm:px-6 text-center text-sm text-muted-foreground">
        Food Linker &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
