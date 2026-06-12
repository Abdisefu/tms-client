import { Temporal } from "@js-temporal/polyfill"; 

// 1. Define the Generic Type (Notice the <T> added here)
export type ApiResponse<T> = 
  | { status: "loading" } 
  | { status: "success"; data: T; fetchedAt: Temporal.Instant } 
  | { status: "error"; message: string; statusCode: number }; 

// 2. Write the Generic Renderer Function (Notice the <T> added here too)
export function renderResponse<T>( 
  response: ApiResponse<T>, 
  formatter: (data: T) => string, 
): string { 
 // TODO: Handle all three states with a switch on response.status. 
  // "loading" → return "Loading..." 
  // "success" → call the formatter with response.data 
  // "error" → return a string with the statusCode and message 
  switch (response.status) {
    case "loading":
      return "Loading...";
      
    case "success":
      // We pass the raw data (which is of type T) into our custom formatting function
      return formatter(response.data);
      
    case "error":
      return `Error ${response.statusCode}: ${response.message}`;
      
    default: {
      // The reliable exhaustiveness protection net
      const _check: never = response;
      throw new Error(`Unhandled API response status: ${JSON.stringify(_check)}`);
    }
  }
}