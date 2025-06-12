
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Leaf, PackageSearch, ArchiveRestore, Home, Loader2 as LoaderIcon } from 'lucide-react'; // Renamed Loader2 to avoid conflict if it was defined locally
import { mockFoodItems } from '@/app/collector/dashboard/page'; 
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// Loader2 component defined here if not globally available or specifically imported
const Loader2 = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
);


export default function ManurerDashboardPage() {
  const { toast } = useToast();
  const [availableWaste, setAvailableWaste] = useState<FoodItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const now = new Date();
    const twoDaysInMs = 2 * 24 * 60 * 60 * 1000;
    
    const filteredItems = mockFoodItems.filter(item => {
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      return !item.isClaimed && itemAgeInMs > twoDaysInMs;
    });
    setAvailableWaste(filteredItems);
    setIsLoading(false);
  }, []);


  const handleProcessWaste = (id: string) => {
    const item = availableWaste.find(fi => fi.id === id);
    toast({
      title: "Waste Processing Initiated (Mock)",
      description: `You've started processing "${item?.title}".`,
    });
    setAvailableWaste(prev => prev.filter(fi => fi.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Leaf className="h-10 w-10 text-primary" />
              <div>
                <h1 className="font-headline text-4xl font-bold">Organic Manurer Dashboard</h1>
                <p className="text-muted-foreground text-lg">Process aged and unclaimed food waste into valuable organic manure.</p>
              </div>
            </div>
            <Link href="/?showRoles=true" passHref>
              <Button variant="outline">
                <Home className="mr-2 h-4 w-4" /> Back to Home
              </Button>
            </Link>
          </div>
          
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <PackageSearch className="h-7 w-7 text-primary" />
                <CardTitle className="font-headline text-2xl">Aged & Unclaimed Food for Processing</CardTitle>
              </div>
              <CardDescription>
                These items were listed more than two days ago and have not been claimed. They are available for manure processing.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                 <div className="text-center py-10">
                  <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary mb-4" />
                  <p className="text-muted-foreground">Loading available items...</p>
                </div>
              ) : availableWaste.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {availableWaste.map((item) => (
                    <FoodListItem 
                      key={item.id} 
                      item={item} 
                      actionText="Process Waste" 
                      onAction={handleProcessWaste} 
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <ArchiveRestore className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                  <h2 className="font-headline text-2xl font-semibold mb-2">No Aged Food Waste Currently Available</h2>
                  <p className="text-muted-foreground">Check back later for items suitable for processing.</p>
                </div>
              )}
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
