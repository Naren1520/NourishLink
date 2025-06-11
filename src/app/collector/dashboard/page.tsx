"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, ListFilter, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

const mockFoodItems: FoodItem[] = [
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
    imageHint: 'sandwiches salads'
  },
  {
    id: '2',
    title: 'Leftover Bakery Items',
    description: 'Assorted pastries, bread, and muffins from a morning conference.',
    quantity: '3 large boxes',
    pickupLocation: 'Grand Convention Hall, City Center',
    pickupDate: 'July 29, 2024',
    pickupTime: '11:00 AM',
    contact: 'Conference Organizers (555-5678)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'bakery items'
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
    imageHint: 'banquet food'
  },
];

export default function CollectorDashboardPage() {
  const { toast } = useToast();

  const handleClaimItem = (id: string) => {
    const item = mockFoodItems.find(fi => fi.id === id);
    toast({
      title: "Food Item Claimed (Mock)",
      description: `You've claimed "${item?.title}". Please coordinate pickup.`,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Truck className="h-10 w-10 text-primary" />
              <div>
                <h1 className="font-headline text-4xl font-bold">Collector Dashboard</h1>
                <p className="text-muted-foreground text-lg">Browse and claim available surplus food items.</p>
              </div>
            </div>
            <Button variant="outline">
              <ListFilter className="mr-2 h-4 w-4" /> Filter Listings
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {mockFoodItems.map((item) => (
              <FoodListItem key={item.id} item={item} actionText="Claim Food" onAction={handleClaimItem} />
            ))}
          </div>
          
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
        NourishLink &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
