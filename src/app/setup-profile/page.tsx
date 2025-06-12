
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Phone, ArrowRight } from "lucide-react";
// import { useToast } from "@/hooks/use-toast"; // Removed useToast import

const profileFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  mobileNumber: z.string().regex(/^\+?[1-9]\d{1,14}$/, { // Basic E.164 format validation
    message: "Please enter a valid mobile number (e.g., +1234567890).",
  }),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const defaultValues: Partial<ProfileFormValues> = {
  name: "",
  mobileNumber: "",
};

export default function SetupProfilePage() {
  const router = useRouter();
  // const { toast } = useToast(); // Removed toast initialization
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
    mode: "onChange",
  });

  function onSubmit(data: ProfileFormValues) {
    console.log("Profile Data Submitted:", data);
    // Toast notification removed
    // toast({
    //   title: "Profile Information (Mock Submit)",
    //   description: (
    //     <pre className="mt-2 w-full max-w-[300px] sm:max-w-[340px] rounded-md bg-slate-950 p-4 overflow-x-auto">
    //       <code className="text-white">{JSON.stringify(data, null, 2)}</code>
    //     </pre>
    //   ),
    // });
    // In a real app, you would save this data to a backend or state management
    router.push('/?showRoles=true');
  }

  return (
    <Card className="w-full max-w-md shadow-xl">
      <CardHeader className="text-center">
        <div className="inline-flex items-center justify-center gap-2 mb-2">
            <User className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline text-2xl sm:text-3xl">Setup Your Profile</CardTitle>
        </div>
        <CardDescription className="text-sm sm:text-base">
          Just a few details to get you started.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base">Full Name</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="e.g., Jane Doe" className="pl-8 sm:pl-10" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mobileNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base">Mobile Number</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Phone className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input type="tel" placeholder="e.g., +1234567890" className="pl-8 sm:pl-10" {...field} />
                    </div>
                  </FormControl>
                  <FormDescription className="text-xs sm:text-sm">
                    Include your country code (e.g., +1 for US).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full text-base sm:text-lg">
              Continue <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

