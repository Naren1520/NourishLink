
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
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Building2 className="h-10 w-10 text-primary" />
              <div>
                <h1 className="font-headline text-4xl font-bold">Event Organizer Dashboard</h1>
                <p className="text-muted-foreground text-lg">Input details of expected leftover food from your events.</p>
              </div>
            </div>
            <Link href="/?showRoles=true" passHref>
              <Button variant="outline">
                <Home className="mr-2 h-4 w-4" /> Back to Home
              </Button>
            </Link>
          </div>
          
          <Card className="shadow-lg mb-8">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Log Leftover Food</CardTitle>
              <CardDescription>
                Provide details about the surplus food to make it available for collection.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FoodInputForm />
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Waste Diversion Suggestions</CardTitle>
              <CardDescription>
                Get AI-powered suggestions for recycling, composting, and connecting with organic manufacturers for your food waste.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" size="lg">
                <Link href="/waste-suggestion">
                  <Sparkles className="mr-2 h-5 w-5" /> Get AI Suggestions
                </Link>
              </Button>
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
