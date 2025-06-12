
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem';
import { Button } from '@/components/ui/button';
import { PawPrint, ListFilter, DollarSign, Home, Loader2 as LoaderIcon, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { mockFoodItems } from '@/app/collector/dashboard/page'; 
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AnimalHusbandryDashboardPage() {
  const { toast } = useToast();
  const [availableFeed, setAvailableFeed] = useState<FoodItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const threeDaysInMs = 3 * 24 * 60 * 60 * 1000;
    const now = new Date();
    
    const filteredItems = mockFoodItems.filter(item => {
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      return item.priceType === 'selling' && 
             !item.isClaimed && 
             itemAgeInMs <= threeDaysInMs;
    });
    setAvailableFeed(filteredItems);
    setIsLoading(false);
  }, []);

  const handlePurchaseItem = (id: string) => {
    const item = availableFeed.find(fi => fi.id === id);
    if (item) {
        toast({
          title: "Purchase Intent Sent (Mock)",
          description: `You've expressed interest in purchasing "${item.title}" for animal feed. Please coordinate payment and pickup.`,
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
              <PawPrint className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              <div>
                <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold">Animal Husbandry Dashboard</h1>
                <p className="text-muted-foreground text-base sm:text-lg">Purchase suitable food items for animal feed.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full md:w-auto md:flex-row md:gap-3 md:items-center">
                <Link href="/?showRoles=true" passHref>
                    <Button variant="outline" className="w-full md:w-auto">
                        <Home className="mr-2 h-4 w-4" /> Back to Home
                    </Button>
                </Link>
                <Button variant="outline" className="w-full md:w-auto">
                    <ListFilter className="mr-2 h-4 w-4" /> Filter Feed Options
                </Button>
            </div>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-2 sm:gap-3">
                    <DollarSign className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                    <CardTitle className="font-headline text-xl sm:text-2xl">Available Food for Purchase (Animal Feed)</CardTitle>
                </div>
              <CardDescription className="text-sm sm:text-base">
                Showing items for sale, unclaimed, and listed within the last 3 days.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-10">
                  <LoaderIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 animate-spin text-primary mb-4" />
                  <p className="text-muted-foreground text-base sm:text-lg">Loading available feed items...</p>
                </div>
              ) : availableFeed.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {availableFeed.map((item) => (
                    <FoodListItem 
                      key={item.id} 
                      item={item} 
                      actionText="Purchase for Animals" 
                      onAction={handlePurchaseItem} 
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-card rounded-lg shadow-inner">
                  <AlertTriangle className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
                  <h2 className="font-headline text-xl sm:text-2xl font-semibold mb-2">No Suitable Feed Currently Available</h2>
                  <p className="text-muted-foreground text-sm sm:text-base">Please check back later for new listings that meet the criteria.</p>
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
