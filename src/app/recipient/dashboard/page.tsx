
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem'; 
import { Button } from '@/components/ui/button';
import { Users, ListFilter, HeartHandshake, Home } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const daysAgo = (days: number): Date => { 
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

const mockRecipientFoodItems: FoodItem[] = [
  {
    id: '101',
    title: 'Community Meal Packets',
    description: 'Balanced meal packets suitable for individuals and families, collected from various events.',
    quantity: 'Approx. 100 packets',
    pickupLocation: 'Central Distribution Hub, 50 Community Drive',
    pickupDate: 'July 28, 2024',
    pickupTime: '05:00 PM - 07:00 PM',
    contact: 'Food Linker Hub (555-0011)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'meal packets',
    uploadTimestamp: daysAgo(0), 
    isClaimed: false,             
    priceType: 'free',
  },
  {
    id: '102',
    title: 'Fresh Produce Box',
    description: 'Boxes of assorted fresh fruits and vegetables.',
    quantity: '20 boxes available',
    pickupLocation: 'Green Grocer Collection Point, 77 Harvest Lane',
    pickupDate: 'July 29, 2024',
    pickupTime: '01:00 PM - 03:00 PM',
    contact: 'Harvest Helpers (555-0022)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fresh produce',
    uploadTimestamp: daysAgo(1), 
    isClaimed: false,             
    priceType: 'free',
  },
];

export default function RecipientDashboardPage() {
  const { toast } = useToast();

  const handleRequestItem = (id: string) => {
    const item = mockRecipientFoodItems.find(fi => fi.id === id);
    toast({
      title: "Food Request Sent (Mock)",
      description: `Your request for "${item?.title}" has been submitted. You'll be notified upon confirmation.`,
    });
  };

  const twoDaysInMs = 2 * 24 * 60 * 60 * 1000;
  const now = new Date();
  const displayableItems = mockRecipientFoodItems.filter(item => {
    const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
    return item.priceType === 'free' && !item.isClaimed && itemAgeInMs <= twoDaysInMs;
  });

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
                <p className="text-muted-foreground text-lg">Find and request available food donations.</p>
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

          {displayableItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayableItems.map((item) => (
                <FoodListItem key={item.id} item={item} actionText="Request Food" onAction={handleRequestItem} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-card rounded-lg shadow">
              <HeartHandshake className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
              <h2 className="font-headline text-2xl font-semibold mb-2">No Free Food Currently Available</h2>
              <p className="text-muted-foreground">Please check back later for new listings.</p>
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
