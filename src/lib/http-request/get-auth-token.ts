"use server";


import { auth } from "@/lib/auth"; 







export async function getAuthToken(): Promise<string | null> {
  try {
    const session = await auth(); 
    
    
    
    const token = (session?.user as any)?.access_token;

    if (token && typeof token === "string") {
      return token;
    }
    
    console.warn(
      "getAuthToken: Token not found in session object or it was not a string.",
    );
    return null;
  } catch (error) {
    
    console.error("Error retrieving auth session in getAuthToken:", error);
    return null;
  }
}
