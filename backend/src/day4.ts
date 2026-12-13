
//7. Real-world project: API Response Handler
//Create src/day4.ts.

//Your task is to build a response handler with:
//- Success response.
//- Error response.
//- Loading response.
//- Discriminated unions.
//- A function that handles every possible state.
//- Exhaustiveness checking.


//1. Define the API response types
interface LoadingResponse {
  status: "loading";
}

interface SuccessResponse {
  status: "success";
  data: {
    id: number;
    name: string;
  };
}

interface ErrorResponse {
  status: "error";
  message: string;
}

//Discriminated Union for API Response
type ApiResponse = LoadingResponse | SuccessResponse | ErrorResponse;

//8. Exhaustiveness Checking with never
//Exhaustiveness checking is a technique used in TypeScript to ensure that all possible cases of a union type are handled in a switch statement or conditional logic. 
//It helps catch unhandled cases at compile time, preventing potential runtime errors.
function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

//9. Function to handle API response
//The handleApiResponse function takes an ApiResponse as input and uses a switch statement to handle each possible state.
function handleApiResponse(response: ApiResponse): void {
    switch (response.status) {
        case "loading":
            console.log("Loading...");
            break;
        case "success":
            console.log("Success:", response.data);
            break;
        case "error":
            console.error("Error:", response.message);
            break;
        default:
            assertNever(response);
    }
}


interface user {
  id: number;
  name: string;
}


const loadingResponse: LoadingResponse = { status: "loading" };
const successResponse: SuccessResponse = {
  status: "success",
  data: {
    id: 1,
    name: "Bhavesh yadav"
  }
};
const errorResponse: ErrorResponse = {
  status: "error",
  message: "An error occurred"
};

handleApiResponse(loadingResponse); // Output: Loading...
handleApiResponse(successResponse); // Output: Success: { id: 1, name: 'John Doe' }
handleApiResponse(errorResponse); // Output: Error: An error occurred