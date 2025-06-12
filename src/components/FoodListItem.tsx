import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Utensils, MapPin, CalendarDays, Clock, Phone } from "lucide-react";
import Image from "next/image";

export interface FoodItem {
  id: string;
  title: string;
  description: string;
  quantity: string;
  pickupLocation: string;
  pickupDate: string; // Represents the intended pickup date
  pickupTime: string;
  contact: string;
  imageUrl?: string;
  imageHint?: string;
  uploadTimestamp: Date; // Date and time when the item was listed
  isClaimed: boolean;    // Whether the item has been claimed by a collector/recipient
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
        <CardDescription className="flex items-center gap-2 text-sm">
          <Utensils className="h-4 w-4 text-primary" /> {item.quantity}
        </CardDescription>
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
