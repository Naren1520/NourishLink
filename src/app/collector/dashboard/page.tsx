
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, ListFilter, Sparkles, Home, Loader2 as LoaderIcon, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';

const daysAgo = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

export const mockFoodItems: FoodItem[] = [
  {
    id: '1',
    title: 'Surplus Sandwiches & Salads (Fresh)',
    description: 'Freshly made sandwiches (veg & non-veg) and mixed green salads from a corporate lunch event.',
    quantity: 'Approx. 50 units',
    pickupLocation: '123 Business Park, Downtown',
    pickupDate: 'Today',
    pickupTime: '03:00 PM',
    contact: 'Event Co. (555-1234)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'sandwiches salads',
    uploadTimestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), 
    isClaimed: false,
    priceType: 'free',
  },
  {
    id: '2',
    title: 'Leftover Bakery Items (Priced, 5hrs old)',
    description: 'Assorted pastries, bread, and muffins. Available for purchase.',
    quantity: '3 large boxes',
    pickupLocation: 'Grand Convention Hall, City Center',
    pickupDate: 'Today',
    pickupTime: '11:00 AM',
    contact: 'Conference Organizers (555-5678)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'bakery items',
    uploadTimestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), 
    isClaimed: false,
    priceType: 'selling',
    priceAmount: 25.00,
  },
   {
    id: '3',
    title: 'Wedding Banquet Feast (Claimed, 1hr old)',
    description: 'Variety of dishes including rice, curries, and desserts from a wedding reception.',
    quantity: 'Serves 30-40 people',
    pickupLocation: 'The Rose Ballroom, Uptown',
    pickupDate: 'Today',
    pickupTime: '10:00 PM',
    contact: 'Wedding Planner (555-8765)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'banquet food',
    uploadTimestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), 
    isClaimed: true, 
    priceType: 'free',
  },
  {
    id: '4',
    title: 'Office Catering Extras (Aged for Manurer)',
    description: 'Sealed meal boxes from an office event. Good for processing.',
    quantity: 'Approx. 20 boxes',
    pickupLocation: 'Tech Hub, Suite 404',
    pickupDate: 'Yesterday', 
    pickupTime: '05:00 PM',
    contact: 'Office Admin (555-0001)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'meal boxes office',
    uploadTimestamp: new Date(Date.now() - 25 * 60 * 60 * 1000), 
    isClaimed: false, 
    priceType: 'free',
  },
  {
    id: '5',
    title: 'Fruit Stand Surplus (Aged for Animal/Manurer, Priced)',
    description: 'Overripe bananas, apples, oranges. Ideal for processing/feed.',
    quantity: '5 crates',
    pickupLocation: 'Farmers Market, Stall 12',
    pickupDate: 'Yesterday',
    pickupTime: '02:00 PM',
    contact: 'Green Farms (555-0002)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fruits surplus',
    uploadTimestamp: daysAgo(2), 
    isClaimed: false,
    priceType: 'selling',
    priceAmount: 5.00,
  },
  {
    id: '6',
    title: 'Catered Lunch (6hrs old)',
    description: 'Remaining portions from a catered lunch. Includes vegetarian and chicken options.',
    quantity: 'Approx. 15 meals',
    pickupLocation: 'Innovation Center, Conf Room A',
    pickupDate: 'Today',
    pickupTime: 'Flexible PM',
    contact: 'Startup Inc. (555-0015)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'catered lunch',
    uploadTimestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), 
    isClaimed: false,
    priceType: 'free',
  },
  {
    id: '7',
    title: 'Conference Snacks (13hrs old - too old for collector)',
    description: 'Leftover snacks - chips, cookies, granola bars.',
    quantity: '2 large bins',
    pickupLocation: 'Tech Summit Venue, Hall B',
    pickupDate: 'Yesterday',
    pickupTime: '06:00 PM',
    contact: 'Summit Coordinators (555-0020)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'conference snacks',
    uploadTimestamp: new Date(Date.now() - 13 * 60 * 60 * 1000), // 13 hours old
    isClaimed: false,
    priceType: 'free',
  },
];

export default function CollectorDashboardPage() {
  const { toast } = useToast();
  const [displayableItems, setDisplayableItems] = useState<FoodItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const twelveHoursInMs = 12 * 60 * 60 * 1000;
    const now = new Date();
    const filteredItems = mockFoodItems.filter(item => {
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      return !item.isClaimed && itemAgeInMs <= twelveHoursInMs;
    });
    setDisplayableItems(filteredItems);
    setIsLoading(false);
  }, []);

  const handleClaimItem = (id: string) => {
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
            title: `Food Item ${item.priceType === 'selling' ? 'Purchase Intent' : 'Claimed'} (Mock)`,
            description: `You've ${item.priceType === 'selling' ? 'expressed interest in purchasing' : 'claimed'} "${item.title}". Please coordinate pickup.`,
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
              <Truck className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              <div>
                <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold">Food Collector Dashboard</h1>
                <p className="text-muted-foreground text-base sm:text-lg">Browse and claim/purchase surplus food listed within the last 12 hours.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full md:w-auto md:flex-row md:gap-3 md:items-center">
                <Link href="/?showRoles=true" passHref>
                    <Button variant="outline" className="w-full md:w-auto">
                        <Home className="mr-2 h-4 w-4" /> Back to Home
                    </Button>
                </Link>
                <Button variant="outline" className="w-full md:w-auto">
                    <ListFilter className="mr-2 h-4 w-4" /> Filter Listings
                </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-10">
              <LoaderIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground text-base sm:text-lg">Loading fresh food items...</p>
            </div>
          ) : displayableItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {displayableItems.map((item) => (
                <FoodListItem 
                  key={item.id} 
                  item={item} 
                  actionText={item.priceType === 'selling' ? 'Buy Food' : 'Claim Food'} 
                  onAction={handleClaimItem} 
                />
              ))}
            </div>
          ) : (
             <div className="text-center py-10 bg-card rounded-lg shadow">
                <AlertTriangle className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
                <h2 className="font-headline text-xl sm:text-2xl font-semibold mb-2">No Fresh Food Items Currently Available</h2>
                <p className="text-muted-foreground text-sm sm:text-base">No items listed in the last 12 hours. Check back later or see Manurer/Animal Husbandry for older listings.</p>
              </div>
          )}
          
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl sm:text-2xl">Waste Management & Manufacturer Connect</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Get AI suggestions for food waste and find organic manufacturers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-sm sm:text-base">
                <Link href="/waste-suggestion">
                  <Sparkles className="mr-2 h-4 w-4 sm:h-5 sm:w-5" /> AI Waste Suggestions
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
