
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem'; 
import { Button } from '@/components/ui/button';
import { HandHelping, ListFilter, HeartCrack, Home, Loader2 as LoaderIcon } from 'lucide-react'; // Using HeartCrack if no items
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { mockFoodItems } from '@/app/collector/dashboard/page'; // Assuming mock data is here for now

export default function VolunteerDashboardPage() {
  const { toast } = useToast();
  const [availableDonations, setAvailableDonations] = useState<FoodItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Volunteers see free items not claimed and not older than 2 days (same as recipient)
    // Adjust if volunteers should see older items as well
    const twoDaysInMs = 2 * 24 * 60 * 60 * 1000;
    const now = new Date();
    const filteredItems = mockFoodItems.filter(item => {
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      return item.priceType === 'free' && !item.isClaimed && itemAgeInMs <= twoDaysInMs;
    });
    setAvailableDonations(filteredItems);
    setIsLoading(false);
  }, []);

  const handleCollectItem = (id: string) => {
    const item = availableDonations.find(fi => fi.id === id);
    toast({
      title: "Collection Initiated (Mock)",
      description: `You've initiated collection for "${item?.title}". Please arrange pickup.`,
    });
    // Optionally, update item state or remove from list
    // setAvailableDonations(prev => prev.filter(fi => fi.id !== id)); 
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <HandHelping className="h-10 w-10 text-primary" />
              <div>
                <h1 className="font-headline text-4xl font-bold">Volunteer Dashboard</h1>
                <p className="text-muted-foreground text-lg">Collect and distribute available food donations.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 md:flex-row md:gap-3 md:items-center">
                <Link href="/?showRoles=true" passHref>
                    <Button variant="outline" className="w-full md:w-auto">
                        <Home className="mr-2 h-4 w-4" /> Back to Home
                    </Button>
                </Link>
                <Button variant="outline" className="w-full md:w-auto">
                    <ListFilter className="mr-2 h-4 w-4" /> Filter Donations
                </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-10">
              <LoaderIcon className="mx-auto h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">Loading available donations...</p>
            </div>
          ) : availableDonations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableDonations.map((item) => (
                <FoodListItem 
                  key={item.id} 
                  item={item} 
                  actionText="Collect for Distribution" 
                  onAction={handleCollectItem} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-card rounded-lg shadow">
              <HeartCrack className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
              <h2 className="font-headline text-2xl font-semibold mb-2">No Donations Currently Available</h2>
              <p className="text-muted-foreground">Please check back later for new listings to distribute.</p>
            </div>
          )}
        </div>
      </main>
       <footer className="py-6 px-6 text-center text-muted-foreground">
        Food Linker &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
