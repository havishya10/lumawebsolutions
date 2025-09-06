"use server";

import * as z from "zod";

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function sendMessage(values: z.infer<typeof formSchema>) {
  // Here you would integrate with a service like Formspree, Resend, or your own backend.
  // For this example, we'll just simulate a successful submission.
  console.log("Received message:", values);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // In a real app, you might have error conditions
  // if (values.email.includes("spam")) {
  //   throw new Error("Failed to send message.");
  // }
  
  return { success: true };
}
