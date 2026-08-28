import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const reviewSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  rating: z.number().int().min(1).max(5),
  body: z.string().trim().min(10, "Please write at least 10 characters").max(1000),
});

export type ReviewInput = z.infer<typeof reviewSchema>;

export interface Review {
  id: string;
  name: string;
  company: string | null;
  rating: number;
  body: string;
  created_at: string;
}

/** Published reviews, newest first. */
export async function fetchReviews(): Promise<Review[]> {
  const { data, error } = await supabase
    .from("reviews")
    .select("id, name, company, rating, body, created_at")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(24);
  if (error || !data) return [];
  return data as Review[];
}

/** Insert a review and return the stored row so the UI can render it live. */
export async function submitReview(input: ReviewInput): Promise<Review> {
  const { data, error } = await supabase
    .from("reviews")
    .insert({
      name: input.name.trim(),
      company: input.company?.trim() || null,
      rating: input.rating,
      body: input.body.trim(),
    })
    .select("id, name, company, rating, body, created_at")
    .single();
  if (error || !data) throw error ?? new Error("Insert failed");
  return data as Review;
}
