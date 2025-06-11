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
    <Button type="submit" disabled={pending} size="lg" className="w-full md:w-auto">
      {pending ? (
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-5 w-5" />
      )}
      Get Suggestions
    </Button>
  );
}

export function WasteSuggestionForm() {
  const [state, formAction] = useFormState(suggestWasteDiversionAction, initialState);

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="h-8 w-8 text-primary" />
          <CardTitle className="font-headline text-3xl">AI Waste Diversion Suggestions</CardTitle>
        </div>
        <CardDescription>
          Enter details about your food waste, and our AI will suggest recycling, composting options, and relevant manufacturer contacts.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="foodDetails" className="text-lg font-medium">Food Waste Details</Label>
            <Textarea
              id="foodDetails"
              name="foodDetails"
              placeholder="e.g., 10 kg of vegetable scraps, 5 loaves of stale bread, 20 liters of used cooking oil..."
              rows={5}
              className="mt-2"
              required
            />
          </div>

          {state?.message && !state.error && (
            <Alert variant="default" className="bg-green-500/10 border-green-500/50 text-green-700 dark:text-green-400">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <AlertTitle className="font-semibold">Success!</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
          {state?.error && (
             <Alert variant="destructive">
              <AlertCircle className="h-5 w-5" />
              <AlertTitle className="font-semibold">Error</AlertTitle>
              <AlertDescription>{state.error} {state.message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>

      {state?.data && (
        <CardContent className="mt-6 border-t pt-6">
          <h3 className="font-headline text-2xl font-semibold mb-4">Generated Suggestions:</h3>
          <div className="space-y-4">
            {state.data.recyclingSuggestion && (
              <Card className="bg-muted/50">
                <CardHeader className="flex flex-row items-center gap-3 pb-2">
                  <Recycle className="h-6 w-6 text-blue-500" />
                  <CardTitle className="text-xl">Recycling Suggestion</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{state.data.recyclingSuggestion}</p>
                </CardContent>
              </Card>
            )}
            {state.data.compostSuggestion && (
              <Card className="bg-muted/50">
                <CardHeader className="flex flex-row items-center gap-3 pb-2">
                  <Leaf className="h-6 w-6 text-green-500" />
                  <CardTitle className="text-xl">Composting Suggestion</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{state.data.compostSuggestion}</p>
                </CardContent>
              </Card>
            )}
            {state.data.manufacturerContact && (
              <Card className="bg-muted/50">
                <CardHeader className="flex flex-row items-center gap-3 pb-2">
                  <Factory className="h-6 w-6 text-gray-500" />
                  <CardTitle className="text-xl">Manufacturer Contact</CardTitle>
                </CardHeader>
                <CardContent>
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
