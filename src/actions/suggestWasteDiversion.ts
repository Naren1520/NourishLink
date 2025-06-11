"use server";

import { wasteDiversionSuggestion, type WasteDiversionSuggestionInput, type WasteDiversionSuggestionOutput } from "@/ai/flows/waste-diversion-suggestion";
import { z } from "zod";

const inputSchema = z.object({
  foodDetails: z.string().min(10, "Food details must be at least 10 characters long."),
});

export interface SuggestionState {
  data?: WasteDiversionSuggestionOutput;
  error?: string;
  message?: string;
}

export async function suggestWasteDiversionAction(
  prevState: SuggestionState,
  formData: FormData
): Promise<SuggestionState> {
  const validatedFields = inputSchema.safeParse({
    foodDetails: formData.get("foodDetails"),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      message: validatedFields.error.flatten().fieldErrors.foodDetails?.join(", ") || "Please provide valid food details.",
    };
  }

  const input: WasteDiversionSuggestionInput = {
    foodDetails: validatedFields.data.foodDetails,
  };

  try {
    const result = await wasteDiversionSuggestion(input);
    return { data: result, message: "Suggestions generated successfully." };
  } catch (error) {
    console.error("Error in wasteDiversionSuggestion:", error);
    return { error: "Failed to generate suggestions. Please try again." };
  }
}
