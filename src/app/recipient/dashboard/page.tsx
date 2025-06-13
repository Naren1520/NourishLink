
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem'; 
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, ListFilter, Home, Loader2 as LoaderIcon, AlertTriangle, PackageCheck, MapPin, ClockIcon, HelpCircleIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const mockRecipientFoodItems: FoodItem[] = [ 
  {
    id: '101',
    title: 'Community Meal Packets (Fresh - 2hrs old)',
    description: 'Balanced meal packets suitable for individuals and families, collected from various events.',
    quantity: 'Approx. 100 packets',
    pickupLocation: 'Central Distribution Hub, 50 Community Drive, Mumbai',
    pickupDate: 'Today',
    pickupTime: '05:00 PM - 07:00 PM',
    contact: 'Food Linker Hub (98XXXXXX20)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'meal packets',
    uploadTimestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), 
    isClaimed: false,             
    priceType: 'free',
  },
  {
    id: '102',
    title: 'Fresh Produce Box (14hrs old - Filtered Out)',
    description: 'Boxes of assorted fresh fruits and vegetables.',
    quantity: '20 boxes available',
    pickupLocation: 'Green Grocer Collection Point, 77 Harvest Lane, Pune',
    pickupDate: 'Yesterday',
    pickupTime: '01:00 PM - 03:00 PM',
    contact: 'Harvest Helpers (98XXXXXX21)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fresh produce',
    uploadTimestamp: new Date(Date.now() - 14 * 60 * 60 * 1000), 
    isClaimed: false,             
    priceType: 'free',
  },
   {
    id: '103',
    title: 'Morning Bakery Surplus (5hrs old)',
    description: 'Freshly baked goods available for immediate pickup.',
    quantity: '1 large box',
    pickupLocation: 'Corner Bakery, Main Street, Bangalore',
    pickupDate: 'Today',
    pickupTime: '09:00 AM - 11:00 AM',
    contact: 'Bakery Manager (98XXXXXX22)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'bakery goods',
    uploadTimestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), 
    isClaimed: false,             
    priceType: 'free',
  }
];

interface TrackedRequest extends FoodItem {
  requestStatus: string;
}

export default function RecipientDashboardPage() {
  const { toast } = useToast();
  const [displayableItems, setDisplayableItems] = useState<FoodItem[]>([]);
  const [trackedRequests, setTrackedRequests] = useState<TrackedRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const twelveHoursInMs = 12 * 60 * 60 * 1000;
    const now = new Date();
    const initialFilteredItems = mockRecipientFoodItems.filter(item => {
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      return item.priceType === 'free' && !item.isClaimed && itemAgeInMs <= twelveHoursInMs;
    });
    setDisplayableItems(initialFilteredItems);
    setIsLoading(false);
  }, []);


  const handleRequestItem = (id: string) => {
    const item = displayableItems.find(fi => fi.id === id);
    if (item) {
      const now = new Date();
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      const itemAgeInHours = itemAgeInMs / (1000 * 60 * 60);

      let status = "Request Acknowledged - Awaiting Collection";
      let toastMessage = `Your request for "${item.title}" has been submitted. A volunteer collector will coordinate delivery if needed.`;

      if (itemAgeInHours > 4 && itemAgeInHours <= 12) {
        status = "Confirmation Pending with Organizer";
        toastMessage = `Confirmation requested from Event Organizer for "${item.title}". You will be notified of its availability. A volunteer collector will coordinate delivery if confirmed.`;
      }
      
      setTrackedRequests(prev => [...prev, { ...item, requestStatus: status }]);
      setDisplayableItems(prev => prev.filter(fi => fi.id !== id));
      
      toast({
        title: "Food Request Submitted",
        description: toastMessage,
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
              <Users className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              <div>
                <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold">Recipient Dashboard</h1>
                <p className="text-muted-foreground text-base sm:text-lg">Find and request free food donations listed within the last 12 hours.</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full md:w-auto md:flex-row md:gap-3 md:items-center">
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
              <LoaderIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground text-base sm:text-lg">Loading available donations...</p>
            </div>
          ) : displayableItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {displayableItems.map((item) => (
                <FoodListItem key={item.id} item={item} actionText="Request Food" onAction={handleRequestItem} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-card rounded-lg shadow">
              <AlertTriangle className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
              <h2 className="font-headline text-xl sm:text-2xl font-semibold mb-2">No Fresh Free Food Currently Available</h2>
              <p className="text-muted-foreground text-sm sm:text-base">No free items listed in the last 12 hours. Please check back later.</p>
            </div>
          )}

          <Card className="mt-6 sm:mt-8 shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-2 sm:gap-3">
                    <PackageCheck className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                    <CardTitle className="font-headline text-xl sm:text-2xl">My Tracked Requests</CardTitle>
                </div>
              <CardDescription className="text-sm sm:text-base">
                Status of your food requests.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {trackedRequests.length > 0 ? (
                <ul className="space-y-4">
                  {trackedRequests.map((request) => (
                    <li key={request.id} className="p-3 sm:p-4 border rounded-lg bg-card shadow">
                      <h3 className="font-semibold text-base sm:text-lg">{request.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">Quantity: {request.quantity}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Status: <span className={`font-medium ${
                          request.requestStatus.includes("Pending") ? 'text-orange-500' : 'text-green-500'
                        }`}>{request.requestStatus}</span>
                      </p>
                       <p className="text-xs text-muted-foreground mt-1">Pickup: {request.pickupLocation} ({request.pickupDate} at {request.pickupTime})</p>
                       <Button asChild size="sm" variant="link" className="mt-2 text-xs sm:text-sm p-0 h-auto">
                        <Link href={`https://maps.google.com/?q=${encodeURIComponent(request.pickupLocation)}`} target="_blank" rel="noopener noreferrer">
                            <MapPin className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Track Delivery / View Location
                        </Link>
                       </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-6">
                  <HelpCircleIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mb-3" />
                  <p className="text-muted-foreground text-sm sm:text-base">You have no active food requests.</p>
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

