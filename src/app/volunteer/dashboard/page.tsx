
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem'; 
import { Button } from '@/components/ui/button';
import { HandHelping, ListFilter, Home, Loader2 as LoaderIcon, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { mockFoodItems } from '@/app/collector/dashboard/page';

export default function VolunteerDashboardPage() {
  const { toast } = useToast();
  const [availableDonations, setAvailableDonations] = useState<FoodItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const twelveHoursInMs = 12 * 60 * 60 * 1000;
    const now = new Date();
    const filteredItems = mockFoodItems.filter(item => { 
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      return item.priceType === 'free' && !item.isClaimed && itemAgeInMs <= twelveHoursInMs;
    });
    setAvailableDonations(filteredItems);
    setIsLoading(false);
  }, []);

  const handleCollectItem = (id: string) => {
    const item = availableDonations.find(fi => fi.id === id);
    if (item) {
      const now = new Date();
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      const itemAgeInHours = itemAgeInMs / (1000 * 60 * 60);

      if (itemAgeInHours > 4 && itemAgeInHours <= 12) {
        toast({
          title: "Confirmation Required",
          description: `Confirmation requested from Event Organizer for "${item.title}". You will be notified of its availability.`,
        });
      } else {
        toast({
          title: "Collection Initiated (Mock)",
          description: `You've initiated collection for "${item.title}". Please arrange pickup.`,
        });
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-4 sm:p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <HandHelping className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              <div>
                <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold">Volunteer Dashboard</h1>
                <p className="text-muted-foreground text-base sm:text-lg">Collect and distribute free food donations listed within the last 12 hours.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full md:w-auto md:flex-row md:gap-3 md:items-center">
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
              <LoaderIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground text-base sm:text-lg">Loading available donations...</p>
            </div>
          ) : availableDonations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
              <AlertTriangle className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
              <h2 className="font-headline text-xl sm:text-2xl font-semibold mb-2">No Fresh Donations Currently Available</h2>
              <p className="text-muted-foreground text-sm sm:text-base">No free items listed in the last 12 hours. Please check back later.</p>
            </div>
          )}
        </div>
      </main>
       <footer className="py-4 sm:py-6 px-4 sm:px-6 text-center text-sm text-muted-foreground">
        Food Linker &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
