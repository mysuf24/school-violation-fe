import { getAuthToken } from "./get-auth-token";



















































interface FetchHelperOptions extends Omit<RequestInit, "body"> {
  body?: object | string; 
  useAuth?: boolean;
  queryParams?: Record<string, unknown>;
  baseURL?: string;
}

export type BaseResponse<TData, TError = Error> = {
  data: TData | null;
  error: TError | null;
};

export type ErrorResponse = {
  status?: number;
  response?: {
    error?: {
      code?: string;
      message?: string;
    };
  };
  code?: number;
};

export async function httpRequest<T = unknown>(
  url: string | URL | Request,
  options: FetchHelperOptions = {},
  logRequest: boolean = false,
  signal?: AbortSignal,
): Promise<[T | null, Error | ErrorResponse | null]> {
  const { useAuth, queryParams, baseURL, ...fetchOptions } = options;
  const fetchUrl = `${baseURL || process.env.NEXT_PUBLIC_BASE_API_URL}${url}`;
  const headers = new Headers(fetchOptions.headers || {});

  const headerContentType = headers.get("Content-Type");
  
  if (!headerContentType && !(fetchOptions.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  if (useAuth) {
    const token = await getAuthToken();
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    } else {
      
      
      console.warn(
        "useAuth was true, but no authentication token was found from Auth.js session.",
      );
    }
  }

  let finalBody: BodyInit | null | undefined = undefined;

  if (fetchOptions.body instanceof FormData) {
    finalBody = fetchOptions.body;
  } else if (typeof fetchOptions.body === "object") {
    finalBody = JSON.stringify(fetchOptions.body);
  } else {
    finalBody = fetchOptions.body;
  }

  const mergedOptions: RequestInit = {
    ...fetchOptions,
    body: finalBody,
    headers,
    signal,
  };

  if (
    mergedOptions.body &&
    typeof mergedOptions.body === "object" &&
    !(fetchOptions.body instanceof FormData)
  ) {
    mergedOptions.body = JSON.stringify(mergedOptions.body);
  }

  
  const finalUrl = new URL(fetchUrl.toString());
  if (queryParams) {
    Object.entries(queryParams).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        if (Array.isArray(value)) {
          value.forEach((val) => {
            finalUrl.searchParams.append(`${key}`, val);
          });
        } else {
          finalUrl.searchParams.append(key, String(value));
        }
      }
    });
  }

  try {
    if (logRequest) {
      console.log("[httpRequest] Request:", {
        ...mergedOptions,
        url: finalUrl.href,
      });
    }

    const response = await fetch(finalUrl.href, mergedOptions);
    
    if (!response.ok) {
      try {
        const responseJson = await response.json();
        return [
          null,
          {
            status: response.status,
            response: responseJson,
          },
        ];
      } catch {
        return [
          null,
          {
            status: response.status,
            response: {
              error: {
                code: String(response.status),
                message: response.statusText,
              },
            },
          },
        ];
      }
    }

    
    if (response.status === 204) {
      return [null as T, null];
    }

    let parsedResponse: T = {} as T;
    const contentType = response.headers.get("Content-type");
    if (contentType?.includes("application/json")) {
      parsedResponse = await response.json();
    } else if (contentType?.includes("text/csv")) {
      parsedResponse = { data: await response.blob() } as T;
    } else if (
      contentType?.includes(
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      )
    ) {
      parsedResponse = { data: await response.blob() } as T;
    } else {
      parsedResponse = { data: await response.text() } as T;
    }

    const data: T = parsedResponse;

    if (logRequest) {
      console.log("[httpRequest] Response:", {
        ...data,
        url: finalUrl.href,
      });
    }
    return [data, null];
  } catch (error) {
    
    console.error("Fetch helper caught an unexpected error:", error);
    if (error instanceof Error) {
      return [null, error];
    }
    
    return [
      null,
      new Error("An unexpected error occurred during the fetch operation."),
    ];
  }
}
