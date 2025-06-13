
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Utensils, MapPin, CalendarDays, Clock, Phone, IndianRupee } from "lucide-react";
import Image from "next/image";

export interface FoodItem {
  id: string;
  title: string;
  description: string;
  quantity: string;
  pickupLocation: string;
  pickupDate: string; 
  pickupTime: string;
  contact: string;
  imageUrl?: string;
  imageHint?: string;
  uploadTimestamp: Date; 
  isClaimed: boolean;  
  priceType?: 'free' | 'selling';
  priceAmount?: number;
}

interface FoodListItemProps {
  item: FoodItem;
  actionText?: string;
  onAction?: (id: string) => void;
}

export function FoodListItem({ item, actionText = "View Details", onAction }: FoodListItemProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {item.imageUrl && (
        <div className="relative w-full h-48">
          <Image 
            src={item.imageUrl} 
            alt={item.title} 
            layout="fill" 
            objectFit="cover" 
            data-ai-hint={item.imageHint || "food package"}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
        <div className="flex items-center justify-between">
          <CardDescription className="flex items-center gap-2 text-sm">
            <Utensils className="h-4 w-4 text-primary" /> {item.quantity}
          </CardDescription>
          <div>
            {item.priceType === 'selling' && typeof item.priceAmount === 'number' && item.priceAmount >= 0 ? (
              <div className="flex items-center gap-1 text-lg font-semibold text-primary">
                <IndianRupee className="h-5 w-5" />
                <span>{item.priceAmount.toFixed(2)}</span>
              </div>
            ) : item.priceType === 'free' ? (
              <Badge variant="secondary" className="text-sm font-semibold px-2.5 py-1">FREE</Badge>
            ) : (
              <Badge variant="outline" className="text-sm font-semibold px-2.5 py-1">Price N/A</Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <p className="text-muted-foreground text-sm">{item.description}</p>
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-accent" />
          <span>{item.pickupLocation}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <CalendarDays className="h-4 w-4 text-accent" />
          <span>{item.pickupDate}</span>
          <Clock className="h-4 w-4 text-accent ml-2" />
          <span>{item.pickupTime}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Phone className="h-4 w-4 text-accent" />
          <span>{item.contact}</span>
        </div>
      </CardContent>
      <CardFooter>
        {onAction && (
          <Button onClick={() => onAction(item.id)} className="w-full">
            {actionText}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

