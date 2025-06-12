
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, ListFilter, Sparkles, Home } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

const daysAgo = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

export const mockFoodItems: FoodItem[] = [
  {
    id: '1',
    title: 'Surplus Sandwiches & Salads',
    description: 'Freshly made sandwiches (veg & non-veg) and mixed green salads from a corporate lunch event.',
    quantity: 'Approx. 50 units',
    pickupLocation: '123 Business Park, Downtown',
    pickupDate: 'July 28, 2024',
    pickupTime: '03:00 PM',
    contact: 'Event Co. (555-1234)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'sandwiches salads',
    uploadTimestamp: daysAgo(1),
    isClaimed: false,
    priceType: 'free',
  },
  {
    id: '2',
    title: 'Leftover Bakery Items (Priced)',
    description: 'Assorted pastries, bread, and muffins from a morning conference. Available for purchase.',
    quantity: '3 large boxes',
    pickupLocation: 'Grand Convention Hall, City Center',
    pickupDate: 'July 29, 2024',
    pickupTime: '11:00 AM',
    contact: 'Conference Organizers (555-5678)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'bakery items',
    uploadTimestamp: daysAgo(0.5), // Uploaded half a day ago
    isClaimed: false,
    priceType: 'selling',
    priceAmount: 25.00,
  },
   {
    id: '3',
    title: 'Wedding Banquet Feast',
    description: 'Variety of dishes including rice, curries, and desserts from a wedding reception.',
    quantity: 'Serves 30-40 people',
    pickupLocation: 'The Rose Ballroom, Uptown',
    pickupDate: 'July 30, 2024',
    pickupTime: '10:00 PM',
    contact: 'Wedding Planner (555-8765)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'banquet food',
    uploadTimestamp: new Date(), 
    isClaimed: true, 
    priceType: 'free',
  },
  {
    id: '4',
    title: 'Office Catering Extras (Aged)',
    description: 'Sealed meal boxes from an office event three days ago. Still good for processing.',
    quantity: 'Approx. 20 boxes',
    pickupLocation: 'Tech Hub, Suite 404',
    pickupDate: 'July 25, 2024', 
    pickupTime: '05:00 PM',
    contact: 'Office Admin (555-0001)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'meal boxes office',
    uploadTimestamp: daysAgo(4), 
    isClaimed: false, 
    priceType: 'free',
  },
  {
    id: '5',
    title: 'Fruit Stand Surplus (Aged)',
    description: 'Overripe bananas, apples, and oranges. Ideal for composting or animal feed processing.',
    quantity: '5 crates',
    pickupLocation: 'Farmers Market, Stall 12',
    pickupDate: 'July 27, 2024',
    pickupTime: '02:00 PM',
    contact: 'Green Farms (555-0002)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fruits surplus',
    uploadTimestamp: daysAgo(3), // Made it 3 days ago to ensure it's > 2 days for manurer filtering
    isClaimed: false,
    priceType: 'selling',
    priceAmount: 5.00,
  },
];

export default function CollectorDashboardPage() {
  const { toast } = useToast();

  const handleClaimItem = (id: string) => {
    const item = mockFoodItems.find(fi => fi.id === id);
    if (item) {
        toast({
          title: `Food Item ${item.priceType === 'selling' ? 'Purchase Intent' : 'Claimed'} (Mock)`,
          description: `You've ${item.priceType === 'selling' ? 'expressed interest in purchasing' : 'claimed'} "${item.title}". Please coordinate pickup.`,
        });
    }
  };
  
  // Collector sees items not claimed and not older than 2 days
  const twoDaysInMs = 2 * 24 * 60 * 60 * 1000;
  const now = new Date();
  const displayableItems = mockFoodItems.filter(item => {
    const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
    return !item.isClaimed && itemAgeInMs <= twoDaysInMs;
  });


  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Truck className="h-10 w-10 text-primary" />
              <div>
                <h1 className="font-headline text-4xl font-bold">Food Collector Dashboard</h1>
                <p className="text-muted-foreground text-lg">Browse and claim available surplus food items.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 md:flex-row md:gap-3 md:items-center">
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

          {displayableItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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
                <Truck className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                <h2 className="font-headline text-2xl font-semibold mb-2">No Fresh Food Items Currently Available</h2>
                <p className="text-muted-foreground">Please check back later for new listings, or see the Manurer dashboard for aged items.</p>
              </div>
          )}
          
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Waste Management & Manufacturer Connect</CardTitle>
              <CardDescription>
                Get AI suggestions for food waste and find organic manufacturers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" size="lg">
                <Link href="/waste-suggestion">
                  <Sparkles className="mr-2 h-5 w-5" /> AI Waste Suggestions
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
