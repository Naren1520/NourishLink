
"use client";

import { AppHeader } from '@/components/AppHeader';
import { FoodListItem, type FoodItem } from '@/components/FoodListItem';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Truck, Sparkles, Home, Loader2 as LoaderIcon, AlertTriangle, Search, Scale, Building2, Utensils, PawPrintIcon, LeafIcon } from 'lucide-react';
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
    pickupLocation: '123 Business Park, Downtown',
    pickupDate: 'Today',
    pickupTime: '03:00 PM',
    contact: 'Event Co. (555-1234)',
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
    pickupLocation: 'Grand Convention Hall, City Center',
    pickupDate: 'Today',
    pickupTime: '11:00 AM',
    contact: 'Conference Organizers (555-5678)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'bakery items',
    uploadTimestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours old
    isClaimed: false,
    priceType: 'selling',
    priceAmount: 25.00,
  },
   {
    id: '3',
    title: 'Wedding Banquet Feast (Claimed, 1hr old)',
    description: 'Variety of dishes including rice, curries, and desserts from a wedding reception. Organizer: Wedding Planner.',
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
    title: 'Office Catering Extras (25hrs old)',
    description: 'Sealed meal boxes from an office event. Good for processing. Organizer: Office Admin.',
    quantity: 'Approx. 20 boxes',
    pickupLocation: 'Tech Hub, Suite 404',
    pickupDate: 'Yesterday', 
    pickupTime: '05:00 PM',
    contact: 'Office Admin (555-0001)',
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
    pickupLocation: 'Farmers Market, Stall 12',
    pickupDate: 'Yesterday',
    pickupTime: '02:00 PM',
    contact: 'Green Farms (555-0002)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fruits surplus',
    uploadTimestamp: daysAgo(2), // 2 days old
    isClaimed: false,
    priceType: 'selling',
    priceAmount: 5.00,
  },
  {
    id: '6',
    title: 'Catered Lunch (7hrs old)',
    description: 'Remaining portions from a catered lunch. Includes vegetarian and chicken options. Organizer: Startup Inc.',
    quantity: 'Approx. 15 meals',
    pickupLocation: 'Innovation Center, Conf Room A',
    pickupDate: 'Today',
    pickupTime: 'Flexible PM',
    contact: 'Startup Inc. (555-0015)',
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
  {
    id: '8',
    title: 'Spoiled Produce (5 days old)',
    description: 'Vegetables and fruits well past their prime, suitable only for composting. Organizer: Local Farm.',
    quantity: '10 crates',
    pickupLocation: 'Farm Back Storage, Rural Route 5',
    pickupDate: 'Available Immediately',
    pickupTime: 'Anytime',
    contact: 'Local Farm (555-0050)',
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
    pickupLocation: 'Bakery Outlet, Industrial Zone',
    pickupDate: 'Available Immediately',
    pickupTime: 'Anytime',
    contact: 'Bakery Outlet (555-0055)',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'old bread',
    uploadTimestamp: daysAgo(7), // 7 days old
    isClaimed: false,
    priceType: 'free',
}
];

export default function CollectorDashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [quantitySearch, setQuantitySearch] = useState('');
  const [organizerSearch, setOrganizerSearch] = useState('');
  const [activeTab, setActiveTab] = useState<string>("fresh");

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
                item.contact.toLowerCase().includes(organizerSearchLower);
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
    const item = mockFoodItems.find(fi => fi.id === id); // Check against all mock items to find it
    if (item) {
        const now = new Date();
        const itemAgeInMs = now.getTime() - item.uploadTimestamp.getTime();
        const itemAgeInHours = itemAgeInMs / (1000 * 60 * 60);
        const twelveHoursInMs = 12 * 60 * 60 * 1000;


        if (itemAgeInMs > (4 * 60 * 60 * 1000) && itemAgeInMs <= twelveHoursInMs) { // 4 to 12 hours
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
        // To visually remove claimed items (mock behavior)
        // In a real app, this would come from backend state update
        // For now, let's assume we update mockFoodItems directly for simplicity in demo
        const updatedMockItems = mockFoodItems.map(fi => fi.id === id ? {...fi, isClaimed: true } : fi);
        // This won't re-render if mockFoodItems is not a state, so the filter will handle it.
        // However, to make it more "real", one might setMockFoodItems(updatedMockItems) if it were state.
    }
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
                <p className="text-muted-foreground text-base sm:text-lg">Categorize and claim/purchase surplus food based on its intended use.</p>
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

    