
import { signOut } from "next-auth/react";
import { ErrorResponse } from ".";





export class ApiError extends Error {
  response: Response;
  status: number;
  payload?: any;

  constructor(response: Response, payload?: any) {
    
    const message =
      payload?.message ||
      `API Error: ${response.status} ${response.statusText}`;
    super(message);
    this.name = "ApiError";
    this.response = response;
    this.status = response.status;
    this.payload = payload;
  }
}


export interface CustomError {
  message: string;
  error?: ErrorResponse;
  details?: string | string[];
  code?: number;
}








export function handleError(
  error: unknown,
  context: string = "performing action",
  authenticatedApi: boolean = true,
): CustomError {
  console.error(`Server Action Error while ${context}:`, error);
  if (error && typeof error === "object" && Object.hasOwn(error, "response")) {
    const errorResponse = error as ErrorResponse;
    if (errorResponse.status === 401 && authenticatedApi) {
      const currentUrl = typeof window !== "undefined" && window.location.href;
      const redirectUrl = currentUrl
        ? `/login?reason=session-expired&callbackUrl=${encodeURIComponent(currentUrl)}`
        : `/login?reason=session-expired`;
      signOut({
        redirect: true,
        redirectTo: redirectUrl,
      });
    }
    return {
      message: "API Error",
      error: errorResponse,
    };
  }

  if (error instanceof Error) {
    return { message: error.message };
  }

  return { message: "An unexpected error occurred. Please try again." };
}
