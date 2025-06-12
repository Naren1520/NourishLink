
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Leaf, PackageSearch, ArchiveRestore, Home, Loader2 as LoaderIcon, ListChecks, ClockIcon, HelpCircleIcon } from 'lucide-react';
import { mockFoodItems } from '@/app/collector/dashboard/page'; 
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface ProcessingItem extends FoodItem {
  processingStatus: string;
}

export default function ManurerDashboardPage() {
  const { toast } = useToast();
  const [availableWaste, setAvailableWaste] = useState<FoodItem[]>([]);
  const [processingQueue, setProcessingQueue] = useState<ProcessingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const now = new Date();
    const twelveHoursInMs = 12 * 60 * 60 * 1000; 
    
    const initialFilteredItems = mockFoodItems.filter(item => {
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      return !item.isClaimed && itemAgeInMs > twelveHoursInMs;
    });
    setAvailableWaste(initialFilteredItems);
    setIsLoading(false);
  }, []);


  const handleProcessWaste = (id: string) => {
    const item = availableWaste.find(fi => fi.id === id);
    if (item) { 
      setProcessingQueue(prev => [...prev, { ...item, processingStatus: "Processing Started" }]);
      setAvailableWaste(prev => prev.filter(fi => fi.id !== id));
      toast({
        title: "Waste Added to Queue",
        description: `"${item.title}" has been added to your processing queue.`,
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-4 sm:p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <Leaf className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              <div>
                <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold">Organic Manurer Dashboard</h1>
                <p className="text-muted-foreground text-base sm:text-lg">Process aged (12+ hours) and unclaimed food waste into valuable organic manure.</p>
              </div>
            </div>
            <Link href="/?showRoles=true" passHref>
              <Button variant="outline" className="w-full md:w-auto">
                <Home className="mr-2 h-4 w-4" /> Back to Home
              </Button>
            </Link>
          </div>
          
          <Card className="shadow-lg mb-6 sm:mb-8">
            <CardHeader>
              <div className="flex items-center gap-2 sm:gap-3">
                <PackageSearch className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                <CardTitle className="font-headline text-xl sm:text-2xl">Aged & Unclaimed Food for Processing</CardTitle>
              </div>
              <CardDescription className="text-sm sm:text-base">
                These items were listed more than 12 hours ago and have not been claimed. They are available for manure processing.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                 <div className="text-center py-10">
                  <LoaderIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 animate-spin text-primary mb-4" />
                  <p className="text-muted-foreground text-base sm:text-lg">Loading available items...</p>
                </div>
              ) : availableWaste.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
                <div className="text-center py-10 bg-card rounded-lg shadow">
                  <ArchiveRestore className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
                  <h2 className="font-headline text-xl sm:text-2xl font-semibold mb-2">No Aged Food Waste Currently Available</h2>
                  <p className="text-muted-foreground text-sm sm:text-base">Check back later for items older than 12 hours suitable for processing.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-2 sm:gap-3">
                <ListChecks className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                <CardTitle className="font-headline text-xl sm:text-2xl">My Processing Queue</CardTitle>
              </div>
              <CardDescription className="text-sm sm:text-base">
                Food items you are currently processing or have queued for processing.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {processingQueue.length > 0 ? (
                <ul className="space-y-4">
                  {processingQueue.map((item) => (
                    <li key={item.id} className="p-3 sm:p-4 border rounded-lg bg-card shadow">
                      <h3 className="font-semibold text-base sm:text-lg">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Status: <span className="font-medium text-blue-500">{item.processingStatus}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Listed: {new Date(item.uploadTimestamp).toLocaleDateString()} {new Date(item.uploadTimestamp).toLocaleTimeString()}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                 <div className="text-center py-6">
                  <HelpCircleIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mb-3" />
                  <p className="text-muted-foreground text-sm sm:text-base">Your processing queue is empty.</p>
                </div>
              )}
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

