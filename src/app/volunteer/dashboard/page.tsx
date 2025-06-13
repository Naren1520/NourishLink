
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem'; 
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HandHelping, ListFilter, Home, Loader2 as LoaderIcon, AlertTriangle, ClipboardList, Map, ClockIcon, HelpCircleIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { mockFoodItems } from '@/app/collector/dashboard/page';

interface CollectionAssignment extends FoodItem {
  assignmentStatus: string;
}

export default function VolunteerDashboardPage() {
  const { toast } = useToast();
  const [availableDonations, setAvailableDonations] = useState<FoodItem[]>([]);
  const [collectionAssignments, setCollectionAssignments] = useState<CollectionAssignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const twelveHoursInMs = 12 * 60 * 60 * 1000;
    const now = new Date();
    const initialFilteredItems = mockFoodItems.filter(item => { 
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      return item.priceType === 'free' && !item.isClaimed && itemAgeInMs <= twelveHoursInMs;
    });
    setAvailableDonations(initialFilteredItems);
    setIsLoading(false);
  }, []);

  const handleCollectItem = (id: string) => {
    const item = availableDonations.find(fi => fi.id === id);
    if (item) {
      const now = new Date();
      const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
      const itemAgeInHours = itemAgeInMs / (1000 * 60 * 60);

      let status = "Pickup Scheduled";
      let toastMessage = `You've initiated collection for "${item.title}". Please arrange pickup.`;

      if (itemAgeInHours > 4 && itemAgeInHours <= 12) {
        status = "Confirmation Pending with Organizer";
        toastMessage = `Confirmation requested from Event Organizer for "${item.title}". You will be notified of its availability.`;
      }
      
      setCollectionAssignments(prev => [...prev, { ...item, assignmentStatus: status }]);
      setAvailableDonations(prev => prev.filter(fi => fi.id !== id));
      
      toast({
        title: "Collection Initiated",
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

          <Card className="mt-6 sm:mt-8 shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-2 sm:gap-3">
                    <ClipboardList className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                    <CardTitle className="font-headline text-xl sm:text-2xl">My Collection Assignments</CardTitle>
                </div>
              <CardDescription className="text-sm sm:text-base">
                Food items you have committed to collect.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {collectionAssignments.length > 0 ? (
                <ul className="space-y-4">
                  {collectionAssignments.map((assignment) => (
                    <li key={assignment.id} className="p-3 sm:p-4 border rounded-lg bg-card shadow">
                      <h3 className="font-semibold text-base sm:text-lg">{assignment.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">Quantity: {assignment.quantity}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Status: <span className={`font-medium ${
                          assignment.assignmentStatus.includes("Pending") ? 'text-orange-500' : 'text-blue-500'
                        }`}>{assignment.assignmentStatus}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Pickup: {assignment.pickupLocation} ({assignment.pickupDate} at {assignment.pickupTime})</p>
                      <Button asChild size="sm" variant="link" className="mt-2 text-xs sm:text-sm p-0 h-auto">
                        <Link href={`https://maps.google.com/?q=${encodeURIComponent(assignment.pickupLocation)}`} target="_blank" rel="noopener noreferrer">
                            <Map className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Track Pickup Route
                        </Link>
                       </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                 <div className="text-center py-6">
                  <HelpCircleIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mb-3" />
                  <p className="text-muted-foreground text-sm sm:text-base">You have no collection assignments.</p>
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

