
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CalendarIcon, Utensils, Clock, IndianRupee } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const foodInputFormSchema = z.object({
  foodType: z.string().min(2, {
    message: "Food type must be at least 2 characters.",
  }),
  quantity: z.string().min(1, {
    message: "Quantity is required.",
  }),
  pickupAddress: z.string().min(5, {
    message: "Pickup address must be at least 5 characters.",
  }),
  pickupDate: z.date({
    required_error: "A pickup date is required.",
  }),
  pickupTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: "Invalid time format. Use HH:MM (24-hour).",
  }),
  contactInfo: z.string().min(5, {
    message: "Contact information must be at least 5 characters.",
  }),
  priceType: z.enum(['free', 'selling'], { 
    required_error: "Price type is required." 
  }),
  priceAmount: z.string().optional(),
  additionalNotes: z.string().optional(),
}).refine(data => {
    if (data.priceType === 'selling') {
      if (!data.priceAmount || data.priceAmount.trim() === "") return false; 
      const price = parseFloat(data.priceAmount);
      return !isNaN(price) && price >= 0; 
    }
    return true;
  }, {
    message: "If 'Selling Price' is selected, a valid non-negative price is required.",
    path: ['priceAmount'],
  });

type FoodInputFormValues = z.infer<typeof foodInputFormSchema>;

const defaultValues: Partial<FoodInputFormValues> = {
  foodType: "",
  quantity: "",
  pickupAddress: "",
  pickupTime: "12:00",
  contactInfo: "",
  priceType: 'free',
  priceAmount: "",
  additionalNotes: "",
};

export function FoodInputForm() {
  const { toast } = useToast();
  const form = useForm<FoodInputFormValues>({
    resolver: zodResolver(foodInputFormSchema),
    defaultValues,
    mode: "onChange",
  });

  const priceType = form.watch("priceType");

  function onSubmit(data: FoodInputFormValues) {
    const submissionData = {
      ...data,
      pickupDate: format(data.pickupDate, "yyyy-MM-dd"),
      priceAmount: data.priceType === 'selling' && data.priceAmount ? parseFloat(data.priceAmount) : undefined,
    };
    console.log(submissionData); 
    toast({
      title: "Food Details Submitted",
      description: (
        <pre className="mt-2 w-full max-w-[300px] sm:max-w-[340px] rounded-md bg-slate-950 p-4 overflow-x-auto">
          <code className="text-white">{JSON.stringify(submissionData, null, 2)}</code>
        </pre>
      ),
    });
    form.reset(); 
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 sm:space-y-8">
        <FormField
          control={form.control}
          name="foodType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Food Type</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Sandwiches, Pasta, Fruits" {...field} />
              </FormControl>
              <FormDescription className="text-xs sm:text-sm">Specify the type of leftover food.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="quantity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Quantity</FormLabel>
              <FormControl>
                <Input placeholder="e.g., 50 servings, 10 kg" {...field} />
              </FormControl>
              <FormDescription className="text-xs sm:text-sm">Estimated amount of food available.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="priceType"
          render={({ field }) => (
            <FormItem className="space-y-2 sm:space-y-3">
              <FormLabel>Price Type</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-4"
                >
                  <FormItem className="flex items-center space-x-2 sm:space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="free" />
                    </FormControl>
                    <FormLabel className="font-normal text-sm sm:text-base">
                      Free (Donation)
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 sm:space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="selling" />
                    </FormControl>
                    <FormLabel className="font-normal text-sm sm:text-base">
                      Selling Price
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {priceType === 'selling' && (
          <FormField
            control={form.control}
            name="priceAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Selling Price (Amount in ₹)</FormLabel>
                <FormControl>
                  <div className="relative">
                    <IndianRupee className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="number" placeholder="e.g., 750.00" className="pl-8 sm:pl-10" {...field} step="0.01" />
                  </div>
                </FormControl>
                <FormDescription className="text-xs sm:text-sm">Enter the price in INR if selling. Must be 0 or more.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="pickupAddress"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pickup Address</FormLabel>
              <FormControl>
                <Input placeholder="Full address for food pickup" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <FormField
            control={form.control}
            name="pickupDate"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Preferred Pickup Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date < new Date(new Date().setHours(0,0,0,0)) 
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="pickupTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred Pickup Time (HH:MM)</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Clock className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="time" className="pl-8 sm:pl-10" {...field} />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="contactInfo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Information</FormLabel>
              <FormControl>
                <Input placeholder="Your name, phone, or email" {...field} />
              </FormControl>
              <FormDescription className="text-xs sm:text-sm">How collectors can reach you.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="additionalNotes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Notes (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Any special instructions or details about the food (e.g., dietary info, packaging)."
                  className="resize-none"
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" size="lg" className="w-full md:w-auto text-sm sm:text-base">
          <Utensils className="mr-2 h-4 w-4 sm:h-5 sm:w-5" /> Submit Food Details
        </Button>
      </form>
    </Form>
  );
}

