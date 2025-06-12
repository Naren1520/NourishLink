
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem'; 
import { Button } from '@/components/ui/button';
import { Users, ListFilter, HeartHandshake, Home, Loader2 as LoaderIcon, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useState, useEffect } from 'react';

// Example mock data for recipients. This data is specific to what recipients might see.
const mockRecipientFoodItems: FoodItem[] = [ // Ensure this uses the global mockFoodItems or has similar items
  {
    id: '101',
    title: 'Community Meal Packets (Fresh - 2hrs old)',
    description: 'Balanced meal packets suitable for individuals and families, collected from various events.',
    quantity: 'Approx. 100 packets',
    pickupLocation: 'Central Distribution Hub, 50 Community Drive',
    pickupDate: 'Today',
    pickupTime: '05:00 PM - 07:00 PM',
    contact: 'Food Linker Hub (555-0011)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'meal packets',
    uploadTimestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours old
    isClaimed: false,             
    priceType: 'free',
  },
  {
    id: '102',
    title: 'Fresh Produce Box (Very Old - Filtered Out)',
    description: 'Boxes of assorted fresh fruits and vegetables.',
    quantity: '20 boxes available',
    pickupLocation: 'Green Grocer Collection Point, 77 Harvest Lane',
    pickupDate: 'Yesterday',
    pickupTime: '01:00 PM - 03:00 PM',
    contact: 'Harvest Helpers (555-0022)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fresh produce',
    uploadTimestamp: new Date(Date.now() - 14 * 60 * 60 * 1000), // 14 hours old (will be filtered out by current logic)
    isClaimed: false,             
    priceType: 'free',
  },
   {
    id: '103',
    title: 'Morning Bakery Surplus (5hrs old)',
    description: 'Freshly baked goods available for immediate pickup.',
    quantity: '1 large box',
    pickupLocation: 'Corner Bakery, Main Street',
    pickupDate: 'Today',
    pickupTime: '09:00 AM - 11:00 AM',
    contact: 'Bakery Manager (555-0033)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'bakery goods',
    uploadTimestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours old
    isClaimed: false,             
    priceType: 'free',
  }
];

export default function RecipientDashboardPage() {
  const { toast } = useToast();
  const [displayableItems, setDisplayableItems] = useState<FoodItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const twelveHoursInMs = 12 * 60 * 60 * 1000;
    const now = new Date();
    // For demonstration, let's assume mockRecipientFoodItems represents the full pool available for recipients
    // In a real app, this would come from a shared data source
    const filteredItems = mockRecipientFoodItems.filter(item => {
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      return item.priceType === 'free' && !item.isClaimed && itemAgeInMs <= twelveHoursInMs;
    });
    setDisplayableItems(filteredItems);
    setIsLoading(false);
  }, []);


  const handleRequestItem = (id: string) => {
    const item = displayableItems.find(fi => fi.id === id);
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
          title: "Food Request Sent (Mock)",
          description: `Your request for "${item.title}" has been submitted. You'll be notified upon confirmation.`,
        });
      }
      // setDisplayableItems(prev => prev.filter(fi => fi.id !== id));
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Users className="h-10 w-10 text-primary" />
              <div>
                <h1 className="font-headline text-4xl font-bold">Recipient Dashboard</h1>
                <p className="text-muted-foreground text-lg">Find and request free food donations listed within the last 12 hours.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 md:flex-row md:gap-3 md:items-center">
                <Link href="/?showRoles=true" passHref>
                    <Button variant="outline" className="w-full md:w-auto">
                        <Home className="mr-2 h-4 w-4" /> Back to Home
                    </Button>
                </Link>
                <Button variant="outline" className="w-full md:w-auto">
                    <ListFilter className="mr-2 h-4 w-4" /> Filter Available Food
                </Button>
            </div>
          </div>

          {isLoading ? (
             <div className="text-center py-10">
              <LoaderIcon className="mx-auto h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">Loading available donations...</p>
            </div>
          ) : displayableItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayableItems.map((item) => (
                <FoodListItem key={item.id} item={item} actionText="Request Food" onAction={handleRequestItem} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-card rounded-lg shadow">
              <AlertTriangle className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
              <h2 className="font-headline text-2xl font-semibold mb-2">No Fresh Free Food Currently Available</h2>
              <p className="text-muted-foreground">No free items listed in the last 12 hours. Please check back later.</p>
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
