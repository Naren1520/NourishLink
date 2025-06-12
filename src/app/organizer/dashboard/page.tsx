
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodInputForm } from '@/components/organizer/FoodInputForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, Sparkles, Home, ClipboardList, Users, CheckCircle, XCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import type { FoodItem } from '@/components/FoodListItem'; // Assuming FoodItem might be useful for request context

interface MockConfirmationRequest {
  id: string;
  foodItemTitle: string;
  foodItemId: string; // Relates to an actual food item if needed
  requestedBy: string; // e.g., "Food Collector - Jane Doe" or "Recipient Org - Community Kitchen"
  quantity: string;
  requestTimestamp: Date;
}

interface MockNearbyCollector {
  id: string;
  name: string;
  contact: string;
  area: string;
  specialty?: string;
}

const mockPendingRequests: MockConfirmationRequest[] = [
  {
    id: 'req1',
    foodItemTitle: 'Surplus Sandwiches & Salads (Fresh)',
    foodItemId: '1',
    requestedBy: 'Food Collector - Speedy Pickups',
    quantity: 'Approx. 20 units',
    requestTimestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 mins ago
  },
  {
    id: 'req2',
    foodItemTitle: 'Catered Lunch (6hrs old)',
    foodItemId: '6',
    requestedBy: 'Recipient Org - Helping Hands Shelter',
    quantity: 'Approx. 10 meals',
    requestTimestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
  },
];

const mockNearbyCollectors: MockNearbyCollector[] = [
  {
    id: 'col1',
    name: 'EcoHaul Services',
    contact: '555-3456',
    area: 'City Wide',
    specialty: 'Refrigerated transport available',
  },
  {
    id: 'col2',
    name: 'GreenWheels Logistics',
    contact: '555-7890',
    area: 'North & East Suburbs',
    specialty: 'Evening pickups preferred',
  },
  {
    id: 'col3',
    name: 'FoodSavers Network',
    contact: '555-2109',
    area: 'Downtown Core',
  },
];


export default function OrganizerDashboardPage() {
  const { toast } = useToast();

  const handleApproveRequest = (requestId: string, foodItemTitle: string) => {
    toast({
      title: "Request Approved (Mock)",
      description: `You have approved the request for "${foodItemTitle}". The requester has been notified.`,
    });
    // In a real app, update backend status and remove from this list
  };

  const handleDeclineRequest = (requestId: string, foodItemTitle: string) => {
    toast({
      title: "Request Declined (Mock)",
      description: `You have declined the request for "${foodItemTitle}".`,
      variant: "destructive",
    });
    // In a real app, update backend status and remove from this list
  };

  const handleContactCollector = (collectorName: string) => {
    toast({
      title: "Contact Initiated (Mock)",
      description: `You are now being connected with ${collectorName}. Please coordinate directly.`,
    });
  };


  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 p-4 sm:p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <Building2 className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              <div>
                <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-bold">Event Organizer Dashboard</h1>
                <p className="text-muted-foreground text-base sm:text-lg">Manage your food surplus and event logistics.</p>
              </div>
            </div>
            <Link href="/?showRoles=true" passHref>
              <Button variant="outline" className="w-full sm:w-auto">
                <Home className="mr-2 h-4 w-4" /> Back to Home
              </Button>
            </Link>
          </div>
          
          <Card className="shadow-lg mb-6 sm:mb-8">
            <CardHeader>
              <CardTitle className="font-headline text-xl sm:text-2xl">Log Leftover Food</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Provide details about the surplus food to make it available for collection.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FoodInputForm />
            </CardContent>
          </Card>

          <Card className="shadow-lg mb-6 sm:mb-8">
            <CardHeader>
              <div className="flex items-center gap-2 sm:gap-3">
                <ClipboardList className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                <CardTitle className="font-headline text-xl sm:text-2xl">Pending Food Confirmations</CardTitle>
              </div>
              <CardDescription className="text-sm sm:text-base">
                Review and respond to requests for food items needing your confirmation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {mockPendingRequests.length > 0 ? (
                <ul className="space-y-4">
                  {mockPendingRequests.map((request) => (
                    <li key={request.id} className="p-3 sm:p-4 border rounded-lg bg-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                      <div>
                        <h3 className="font-semibold text-base sm:text-lg">{request.foodItemTitle}</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          Requested by: {request.requestedBy} for {request.quantity}
                        </p>
                        <p className="text-xs text-muted-foreground/80">
                          Time: {request.requestTimestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      <div className="flex gap-2 sm:gap-3 flex-shrink-0">
                        <Button size="sm" variant="outline" onClick={() => handleApproveRequest(request.id, request.foodItemTitle)} className="text-xs sm:text-sm">
                          <CheckCircle className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Approve
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDeclineRequest(request.id, request.foodItemTitle)} className="text-xs sm:text-sm">
                          <XCircle className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Decline
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground text-center py-4 text-sm sm:text-base">No pending confirmations at this time.</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg mb-6 sm:mb-8">
             <CardHeader>
              <div className="flex items-center gap-2 sm:gap-3">
                <Users className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                <CardTitle className="font-headline text-xl sm:text-2xl">Nearby Available Food Collectors</CardTitle>
              </div>
              <CardDescription className="text-sm sm:text-base">
                Connect with collectors who can pick up your surplus food.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {mockNearbyCollectors.length > 0 ? (
                <ul className="space-y-3 sm:space-y-4">
                  {mockNearbyCollectors.map((collector) => (
                    <li key={collector.id} className="p-3 sm:p-4 border rounded-lg bg-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                      <div>
                        <h3 className="font-semibold text-base sm:text-lg">{collector.name}</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground">Contact: {collector.contact}</p>
                        <p className="text-xs sm:text-sm text-muted-foreground">Area: {collector.area}</p>
                        {collector.specialty && <p className="text-xs text-muted-foreground/80">Notes: {collector.specialty}</p>}
                      </div>
                      <Button size="sm" variant="outline" onClick={() => handleContactCollector(collector.name)} className="text-xs sm:text-sm flex-shrink-0">
                        <Phone className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Contact Collector
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground text-center py-4 text-sm sm:text-base">No nearby collectors listed at this time.</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl sm:text-2xl">Waste Diversion Suggestions</CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Get AI-powered suggestions for recycling, composting, and connecting with organic manufacturers for your food waste.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-sm sm:text-base">
                <Link href="/waste-suggestion">
                  <Sparkles className="mr-2 h-4 w-4 sm:h-5 sm:w-5" /> Get AI Suggestions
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
