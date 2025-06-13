
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Truck, Sparkles, Home, Loader2 as LoaderIcon, AlertTriangle, Search, Scale, Building2, Utensils, PawPrintIcon, LeafIcon, ClipboardList, PackageCheck, CheckCircle, Map } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect, useMemo } from 'react';

const daysAgo = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

export const mockFoodItems: FoodItem[] = [
  {
    id: '1',
    title: 'Surplus Sandwiches & Salads (Fresh)',
    description: 'Freshly made sandwiches (veg & non-veg) and mixed green salads from a corporate lunch event. Organizer: Event Co.',
    quantity: 'Approx. 50 units',
    pickupLocation: '123 Business Park, Downtown, Mumbai',
    pickupDate: 'Today',
    pickupTime: '03:00 PM',
    contact: 'Event Co. (98XXXXXX01)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'sandwiches salads',
    uploadTimestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours old
    isClaimed: false,
    priceType: 'free',
  },
  {
    id: '2',
    title: 'Leftover Bakery Items (Priced, 5hrs old)',
    description: 'Assorted pastries, bread, and muffins. Available for purchase. Organizer: Conference Organizers',
    quantity: '3 large boxes',
    pickupLocation: 'Grand Convention Hall, City Center, Delhi',
    pickupDate: 'Today',
    pickupTime: '11:00 AM',
    contact: 'Conference Organizers (98XXXXXX02)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'bakery items',
    uploadTimestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours old
    isClaimed: false,
    priceType: 'selling',
    priceAmount: 250.00,
  },
   {
    id: '3',
    title: 'Wedding Banquet Feast (Claimed, 1hr old)',
    description: 'Variety of dishes including rice, curries, and desserts from a wedding reception. Organizer: Wedding Planner.',
    quantity: 'Serves 30-40 people',
    pickupLocation: 'The Rose Ballroom, Uptown, Bangalore',
    pickupDate: 'Today',
    pickupTime: '10:00 PM',
    contact: 'Wedding Planner (98XXXXXX03)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'banquet food',
    uploadTimestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), 
    isClaimed: true, 
    priceType: 'free',
  },
  {
    id: '4',
    title: 'Office Catering Extras (25hrs old)',
    description: 'Sealed meal boxes from an office event. Good for processing. Organizer: Office Admin.',
    quantity: 'Approx. 20 boxes',
    pickupLocation: 'Tech Hub, Suite 404, Pune',
    pickupDate: 'Yesterday', 
    pickupTime: '05:00 PM',
    contact: 'Office Admin (98XXXXXX04)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'meal boxes office',
    uploadTimestamp: new Date(Date.now() - 25 * 60 * 60 * 1000), // 25 hours old
    isClaimed: false, 
    priceType: 'free',
  },
  {
    id: '5',
    title: 'Fruit Stand Surplus (2 days old, Priced)',
    description: 'Overripe bananas, apples, oranges. Ideal for processing/feed. Organizer: Green Farms.',
    quantity: '5 crates',
    pickupLocation: 'Farmers Market, Stall 12, Hyderabad',
    pickupDate: 'Yesterday',
    pickupTime: '02:00 PM',
    contact: 'Green Farms (98XXXXXX05)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fruits surplus',
    uploadTimestamp: daysAgo(2), // 2 days old
    isClaimed: false,
    priceType: 'selling',
    priceAmount: 50.00,
  },
  {
    id: '6',
    title: 'Catered Lunch (7hrs old)',
    description: 'Remaining portions from a catered lunch. Includes vegetarian and chicken options. Organizer: Startup Inc.',
    quantity: 'Approx. 15 meals',
    pickupLocation: 'Innovation Center, Conf Room A, Chennai',
    pickupDate: 'Today',
    pickupTime: 'Flexible PM',
    contact: 'Startup Inc. (98XXXXXX06)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'catered lunch',
    uploadTimestamp: new Date(Date.now() - 7 * 60 * 60 * 1000), // 7 hours old
    isClaimed: false,
    priceType: 'free',
  },
  {
    id: '7',
    title: 'Conference Snacks (13hrs old)',
    description: 'Leftover snacks - chips, cookies, granola bars. Organizer: Summit Coordinators.',
    quantity: '2 large bins',
    pickupLocation: 'Tech Summit Venue, Hall B, Gurgaon',
    pickupDate: 'Yesterday',
    pickupTime: '06:00 PM',
    contact: 'Summit Coordinators (98XXXXXX07)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'conference snacks',
    uploadTimestamp: new Date(Date.now() - 13 * 60 * 60 * 1000), // 13 hours old
    isClaimed: false,
    priceType: 'free',
  },
  {
    id: '8',
    title: 'Spoiled Produce (5 days old)',
    description: 'Vegetables and fruits well past their prime, suitable only for composting. Organizer: Local Farm.',
    quantity: '10 crates',
    pickupLocation: 'Farm Back Storage, Rural Route 5, Nashik',
    pickupDate: 'Available Immediately',
    pickupTime: 'Anytime',
    contact: 'Local Farm (98XXXXXX08)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'spoiled produce',
    uploadTimestamp: daysAgo(5), // 5 days old
    isClaimed: false,
    priceType: 'free',
},
{
    id: '9',
    title: 'Very Old Bread (1 week old)',
    description: 'Stale bread, good for high-quality compost. Organizer: Bakery Outlet.',
    quantity: '5 large bags',
    pickupLocation: 'Bakery Outlet, Industrial Zone, Ahmedabad',
    pickupDate: 'Available Immediately',
    pickupTime: 'Anytime',
    contact: 'Bakery Outlet (98XXXXXX09)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'old bread',
    uploadTimestamp: daysAgo(7), // 7 days old
    isClaimed: false,
    priceType: 'free',
}
];

export interface AssignedTask {
  id: string;
  foodItemTitle: string;
  quantity: string;
  pickupFrom: {
    name: string;
    location: string;
    contact?: string;
  };
  deliverTo?: {
    name: string;
    location: string;
    contact?: string;
  };
  status: 'Pending Pickup' | 'En Route' | 'Pending Drop-off at Hub' | 'Delivered' | 'Completed';
  notes?: string;
}

const mockAssignedTasks: AssignedTask[] = [
  {
    id: 'task1',
    foodItemTitle: 'Surplus Sandwiches & Salads (Fresh)',
    quantity: 'Approx. 20 units',
    pickupFrom: {
      name: 'Event Co.',
      location: '123 Business Park, Downtown, Mumbai',
      contact: '98XXXXXX01',
    },
    deliverTo: {
      name: 'Community Shelter Downtown',
      location: '101 Main Street, Downtown, Mumbai',
      contact: 'Shelter Admin (98XXXXXX10)',
    },
    status: 'Pending Pickup',
    notes: 'Recipient expects delivery by 5 PM.',
  },
  {
    id: 'task2',
    foodItemTitle: 'Catered Lunch (7hrs old)',
    quantity: 'Approx. 10 meals',
    pickupFrom: {
      name: 'Startup Inc.',
      location: 'Innovation Center, Conf Room A, Chennai',
      contact: '98XXXXXX06',
    },
    status: 'Pending Pickup',
    notes: 'Pickup confirmed with organizer for 3 PM.',
  },
  {
    id: 'task3',
    foodItemTitle: 'Fruit Stand Surplus (2 days old, Priced)',
    quantity: '2 crates',
    pickupFrom: {
        name: 'Green Farms',
        location: 'Farmers Market, Stall 12, Hyderabad',
        contact: '98XXXXXX05',
    },
    deliverTo: {
        name: 'Animal Feed Processor Inc.',
        location: 'Industrial Area, Unit B, Hyderabad',
        contact: 'Processor Admin (98XXXXXX11)'
    },
    status: 'En Route',
    notes: 'Invoice #123 required for priced item.'
  }
];


export default function CollectorDashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [quantitySearch, setQuantitySearch] = useState('');
  const [organizerSearch, setOrganizerSearch] = useState('');
  const [activeTab, setActiveTab] = useState<string>("fresh");
  const [assignedTasks, setAssignedTasks] = useState<AssignedTask[]>(mockAssignedTasks);

  const filteredItemsByCategory = useMemo(() => {
    const now = new Date();
    const sixHoursInMs = 6 * 60 * 60 * 1000;
    const seventyTwoHoursInMs = 72 * 60 * 60 * 1000;

    let itemsToFilter = mockFoodItems.filter(item => !item.isClaimed);

    const searchTermLower = searchTerm.toLowerCase();
    const quantitySearchLower = quantitySearch.toLowerCase();
    const organizerSearchLower = organizerSearch.toLowerCase();

    if (searchTermLower || quantitySearchLower || organizerSearchLower) {
        itemsToFilter = itemsToFilter.filter(item => {
            const matchesSearchTerm = searchTermLower === '' ||
                item.title.toLowerCase().includes(searchTermLower) ||
                item.description.toLowerCase().includes(searchTermLower);
            const matchesQuantity = quantitySearchLower === '' ||
                item.quantity.toLowerCase().includes(quantitySearchLower);
            const matchesOrganizer = organizerSearchLower === '' ||
                (item.contact && item.contact.toLowerCase().includes(organizerSearchLower));
            return matchesSearchTerm && matchesQuantity && matchesOrganizer;
        });
    }

    if (activeTab === 'fresh') {
        return itemsToFilter.filter(item => {
            const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
            return itemAgeInMs <= sixHoursInMs;
        });
    } else if (activeTab === 'animal') {
        return itemsToFilter.filter(item => {
            const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
            return itemAgeInMs > sixHoursInMs && itemAgeInMs <= seventyTwoHoursInMs;
        });
    } else if (activeTab === 'manure') {
        return itemsToFilter.filter(item => {
            const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
            return itemAgeInMs > seventyTwoHoursInMs;
        });
    }
    return [];
  }, [searchTerm, quantitySearch, organizerSearch, activeTab]);

  useEffect(() => {
    setIsLoading(false);
  }, []);


  const handleClaimItem = (id: string) => {
    const item = mockFoodItems.find(fi => fi.id === id); 
    if (item) {
        const now = new Date();
        const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
        const twelveHoursInMs = 12 * 60 * 60 * 1000;

        if (itemAgeInMs > (4 * 60 * 60 * 1000) && itemAgeInMs <= twelveHoursInMs) { 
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

  const handleUpdateTaskStatus = (taskId: string, newStatus: AssignedTask['status']) => {
    setAssignedTasks(prevTasks => 
        prevTasks.map(task => 
            task.id === taskId ? { ...task, status: newStatus } : task
        )
    );
    toast({
        title: "Task Status Updated (Mock)",
        description: `Task "${assignedTasks.find(t=>t.id === taskId)?.foodItemTitle}" marked as ${newStatus}.`,
    });
  };
  
  const getTabEmptyState = () => {
    if (isLoading) return null;

    const baseMessage = "No items match your current search criteria";
    let specificMessage = "";

    switch(activeTab) {
        case 'fresh':
            specificMessage = "for 'Fresh Direct Use' (<= 6 hours old).";
            break;
        case 'animal':
            specificMessage = "for 'Animal Feed' (> 6 and <= 72 hours old).";
            break;
        case 'manure':
            specificMessage = "for 'Composting/Manure' (> 72 hours old).";
            break;
        default:
            specificMessage = ".";
    }
    return (
        <div className="text-center py-10 bg-card rounded-lg shadow">
            <AlertTriangle className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mb-4" />
            <h2 className="font-headline text-xl sm:text-2xl font-semibold mb-2">No Matching Food Items</h2>
            <p className="text-muted-foreground text-sm sm:text-base">
                {baseMessage} {specificMessage} Try adjusting your search or check other categories.
            </p>
        </div>
    );
  }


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
                <p className="text-muted-foreground text-base sm:text-lg">Categorize, claim/purchase surplus food, and manage assigned tasks.</p>
              </div>
            </div>
            <Link href="/?showRoles=true" passHref>
                <Button variant="outline" className="w-full md:w-auto">
                    <Home className="mr-2 h-4 w-4" /> Back to Home
                </Button>
            </Link>
          </div>

          <Card className="mb-6 sm:mb-8 shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-lg sm:text-xl">Search Available Food</CardTitle>
               <CardDescription className="text-xs sm:text-sm">
                Search applies within the selected category tab below.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="relative">
                <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="search"
                  placeholder="Search food (e.g., sandwiches)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 sm:pl-10"
                />
              </div>
              <div className="relative">
                <Scale className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="search"
                  placeholder="Quantity (e.g., 10 units)..."
                  value={quantitySearch}
                  onChange={(e) => setQuantitySearch(e.target.value)}
                  className="pl-8 sm:pl-10"
                />
              </div>
              <div className="relative">
                <Building2 className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="search"
                  placeholder="Organizer (e.g., Event Co)..."
                  value={organizerSearch}
                  onChange={(e) => setOrganizerSearch(e.target.value)}
                  className="pl-8 sm:pl-10"
                />
              </div>
            </CardContent>
          </Card>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-6 sm:mb-8">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto sm:h-10">
              <TabsTrigger value="fresh" className="py-2 sm:py-1.5 text-xs sm:text-sm">
                <Utensils className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Fresh Direct Use (&lt;= 6hrs)
              </TabsTrigger>
              <TabsTrigger value="animal" className="py-2 sm:py-1.5 text-xs sm:text-sm">
                <PawPrintIcon className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Animal Feed (6-72hrs)
              </TabsTrigger>
              <TabsTrigger value="manure" className="py-2 sm:py-1.5 text-xs sm:text-sm">
                <LeafIcon className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Composting/Manure (&gt; 72hrs)
              </TabsTrigger>
            </TabsList>
            
            {['fresh', 'animal', 'manure'].map(tabValue => (
                <TabsContent key={tabValue} value={tabValue}>
                    {isLoading ? (
                        <div className="text-center py-10">
                        <LoaderIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 animate-spin text-primary mb-4" />
                        <p className="text-muted-foreground text-base sm:text-lg">Loading items...</p>
                        </div>
                    ) : filteredItemsByCategory.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {filteredItemsByCategory.map((item) => (
                            <FoodListItem 
                            key={item.id} 
                            item={item} 
                            actionText={item.priceType === 'selling' ? 'Buy Food' : 'Claim Food'} 
                            onAction={handleClaimItem} 
                            />
                        ))}
                        </div>
                    ) : (
                        getTabEmptyState()
                    )}
                </TabsContent>
            ))}
          </Tabs>
          
          <Card className="shadow-lg mb-6 sm:mb-8">
            <CardHeader>
              <div className="flex items-center gap-2 sm:gap-3">
                  <ClipboardList className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                  <CardTitle className="font-headline text-xl sm:text-2xl">My Assigned Tasks</CardTitle>
              </div>
              <CardDescription className="text-sm sm:text-base">
                Manage your assigned pickups and deliveries.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {assignedTasks.length > 0 ? (
                <ul className="space-y-4">
                  {assignedTasks.map((task) => (
                    <li key={task.id} className="p-3 sm:p-4 border rounded-lg bg-card shadow">
                      <h3 className="font-semibold text-base sm:text-lg">{task.foodItemTitle} <span className="text-sm font-normal text-muted-foreground">({task.quantity})</span></h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Status: <span className={`font-medium ${
                            task.status === 'Pending Pickup' ? 'text-orange-500' :
                            task.status === 'En Route' ? 'text-blue-500' :
                            task.status === 'Delivered' || task.status === 'Completed' ? 'text-green-500' :
                            'text-muted-foreground'
                        }`}>{task.status}</span>
                      </p>
                      <div className="mt-2 text-xs sm:text-sm space-y-1">
                        <p><strong className="font-medium">Pickup From:</strong> {task.pickupFrom.name} ({task.pickupFrom.location})</p>
                        {task.pickupFrom.contact && <p><strong className="font-medium">Contact:</strong> {task.pickupFrom.contact}</p>}
                        {task.deliverTo && (
                          <>
                            <p><strong className="font-medium">Deliver To:</strong> {task.deliverTo.name} ({task.deliverTo.location})</p>
                            {task.deliverTo.contact && <p><strong className="font-medium">Contact:</strong> {task.deliverTo.contact}</p>}
                          </>
                        )}
                        {task.notes && <p><strong className="font-medium">Notes:</strong> {task.notes}</p>}
                      </div>
                      <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row gap-2 items-start">
                        {task.status === 'Pending Pickup' && (
                           <Button 
                             size="sm" 
                             variant="outline" 
                             onClick={() => handleUpdateTaskStatus(task.id, task.deliverTo ? 'En Route' : 'Pending Drop-off at Hub')}
                             className="text-xs sm:text-sm w-full sm:w-auto"
                           >
                             <Truck className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Mark as Picked Up / En Route
                           </Button>
                        )}
                        {(task.status === 'En Route' || task.status === 'Pending Drop-off at Hub') && (
                           <Button 
                             size="sm" 
                             variant="default" 
                             onClick={() => handleUpdateTaskStatus(task.id, 'Completed')}
                             className="text-xs sm:text-sm w-full sm:w-auto"
                           >
                             <CheckCircle className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Mark as Delivered / Completed
                           </Button>
                        )}
                        {task.deliverTo && (task.status === 'En Route' || task.status === 'Pending Pickup') && (
                            <Button asChild size="sm" variant="link" className="text-xs sm:text-sm w-full sm:w-auto p-0 h-auto self-start sm:self-center">
                                <Link href={`https://maps.google.com/?q=${encodeURIComponent(task.deliverTo.location)}`} target="_blank" rel="noopener noreferrer">
                                    <Map className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> Track on Map
                                </Link>
                            </Button>
                        )}
                         {!task.deliverTo && (task.status === 'Pending Pickup' || task.status === 'Pending Drop-off at Hub') && (
                             <Button asChild size="sm" variant="link" className="text-xs sm:text-sm w-full sm:w-auto p-0 h-auto self-start sm:self-center">
                                <Link href={`https://maps.google.com/?q=${encodeURIComponent(task.pickupFrom.location)}`} target="_blank" rel="noopener noreferrer">
                                    <Map className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" /> View Pickup Location
                                </Link>
                            </Button>
                         )}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-6">
                    <PackageCheck className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground text-sm sm:text-base">No assigned tasks at the moment.</p>
                </div>
              )}
            </CardContent>
          </Card>


          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-2 sm:gap-3">
                <Sparkles className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                <CardTitle className="font-headline text-xl sm:text-2xl">Waste Management & Manufacturer Connect</CardTitle>
              </div>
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
