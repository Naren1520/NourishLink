
"use client";

import { useFormState, useFormStatus } from "react-dom";
import { suggestWasteDiversionAction, type SuggestionState } from "@/actions/suggestWasteDiversion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Sparkles, Recycle, Leaf, Factory, AlertCircle, CheckCircle, Loader2 } from "lucide-react";

const initialState: SuggestionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto text-sm sm:text-base">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
      )}
      Get Suggestions
    </Button>
  );
}

export function WasteSuggestionForm() {
  const [state, formAction] = useFormState(suggestWasteDiversionAction, initialState);

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg p-2 sm:p-0">
      <CardHeader className="px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-2">
          <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
          <CardTitle className="font-headline text-xl sm:text-2xl md:text-3xl">AI Waste Diversion Suggestions</CardTitle>
        </div>
        <CardDescription className="text-sm sm:text-base">
          Enter details about your food waste, and our AI will suggest recycling, composting options, and relevant manufacturer contacts.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
          <div>
            <Label htmlFor="foodDetails" className="text-base sm:text-lg font-medium">Food Waste Details</Label>
            <Textarea
              id="foodDetails"
              name="foodDetails"
              placeholder="e.g., 10 kg of vegetable scraps, 5 loaves of stale bread, 20 liters of used cooking oil..."
              rows={4}
              className="mt-1 sm:mt-2 text-sm sm:text-base"
              required
            />
          </div>

          {state?.message && !state.error && (
            <Alert variant="default" className="bg-green-500/10 border-green-500/50 text-green-700 dark:text-green-400">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
              <AlertTitle className="font-semibold text-sm sm:text-base">Success!</AlertTitle>
              <AlertDescription className="text-xs sm:text-sm">{state.message}</AlertDescription>
            </Alert>
          )}
          {state?.error && (
             <Alert variant="destructive">
              <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5" />
              <AlertTitle className="font-semibold text-sm sm:text-base">Error</AlertTitle>
              <AlertDescription className="text-xs sm:text-sm">{state.error} {state.message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="px-4 pb-4 sm:px-6 sm:pb-6">
          <SubmitButton />
        </CardFooter>
      </form>

      {state?.data && (
        <CardContent className="mt-4 sm:mt-6 border-t pt-4 sm:pt-6 px-4 sm:px-6">
          <h3 className="font-headline text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4">Generated Suggestions:</h3>
          <div className="space-y-3 sm:space-y-4">
            {state.data.recyclingSuggestion && (
              <Card className="bg-muted/50">
                <CardHeader className="flex flex-row items-center gap-2 sm:gap-3 pb-1 sm:pb-2">
                  <Recycle className="h-5 w-5 sm:h-6 sm:w-6 text-blue-500" />
                  <CardTitle className="text-base sm:text-lg md:text-xl">Recycling Suggestion</CardTitle>
                </CardHeader>
                <CardContent className="text-sm sm:text-base">
                  <p>{state.data.recyclingSuggestion}</p>
                </CardContent>
              </Card>
            )}
            {state.data.compostSuggestion && (
              <Card className="bg-muted/50">
                <CardHeader className="flex flex-row items-center gap-2 sm:gap-3 pb-1 sm:pb-2">
                  <Leaf className="h-5 w-5 sm:h-6 sm:w-6 text-green-500" />
                  <CardTitle className="text-base sm:text-lg md:text-xl">Composting Suggestion</CardTitle>
                </CardHeader>
                <CardContent className="text-sm sm:text-base">
                  <p>{state.data.compostSuggestion}</p>
                </CardContent>
              </Card>
            )}
            {state.data.manufacturerContact && (
              <Card className="bg-muted/50">
                <CardHeader className="flex flex-row items-center gap-2 sm:gap-3 pb-1 sm:pb-2">
                  <Factory className="h-5 w-5 sm:h-6 sm:w-6 text-gray-500" />
                  <CardTitle className="text-base sm:text-lg md:text-xl">Manufacturer Contact</CardTitle>
                </CardHeader>
                <CardContent className="text-sm sm:text-base">
                  <p className="whitespace-pre-wrap">{state.data.manufacturerContact}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
