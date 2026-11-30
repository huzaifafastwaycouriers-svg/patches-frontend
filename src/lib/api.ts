import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from "axios";

/**
 * Simple API Response Type
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode: number;
}

/**
 * Simple API Client using Axios
 * Direct communication with backend
 */
class ApiClient {
  private axiosInstance: AxiosInstance;

  constructor(
    baseURL: string = process.env.NEXT_PUBLIC_BACKEND_URL ||
      "http://localhost:5000",
  ) {
    this.axiosInstance = axios.create({
      baseURL,
      headers: { "Content-Type": "application/json" },
      withCredentials: false,
    });
  }

  /**
   * Add auth token to requests
   */
  setToken(token: string): void {
    this.axiosInstance.defaults.headers.common["Authorization"] =
      `Bearer ${token}`;
  }

  /**
   * Remove auth token
   */
  clearToken(): void {
    delete this.axiosInstance.defaults.headers.common["Authorization"];
  }

  /**
   * Generic request handler with automatic token inclusion
   */
  private async request<T>(
    method: string,
    url: string,
    data?: any,
  ): Promise<ApiResponse<T>> {
    try {
      // Automatically attach auth token
      if (typeof window !== "undefined") {
        const token = localStorage.getItem("authToken");

        if (token) {
          this.axiosInstance.defaults.headers.common["Authorization"] =
            `Bearer ${token}`;
        } else {
          delete this.axiosInstance.defaults.headers.common["Authorization"];
        }
      }

      const response = await this.axiosInstance.request<ApiResponse<T>>({
        method,
        url,
        data,
      });

      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<any>;

      // Network Error
      if (!axiosError.response) {
        throw new Error("Network error. Backend server unreachable.");
      }

      const responseData = axiosError.response.data;

      let errorMessage = "Request failed";

      if (responseData) {
        // Validation Errors
        if (responseData.message?.error) {
          if (typeof responseData.message.error === "object") {
            const errors = Object.values(responseData.message.error);

            errorMessage =
              errors.length > 0 ? String(errors[0]) : "Validation failed";
          } else {
            errorMessage = responseData.message.error;
          }
        }
        // Direct Error
        else if (responseData.error) {
          errorMessage = responseData.error;
        }
        // String Message
        else if (typeof responseData.message === "string") {
          errorMessage = responseData.message;
        }
        // Fallback
        else if (responseData.status === "fail" && responseData.message) {
          errorMessage = String(responseData.message);
        }
      }

      const customError = new Error(errorMessage) as Error & {
        statusCode?: number;
        data?: any;
      };

      customError.statusCode = axiosError.response.status;
      customError.data = responseData;

      throw customError;
    }
  }

  /**
   * GET request
   */
  get<T = any>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    return this.request("GET", url);
  }

  /**
   * POST request
   */
  post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    return this.request("POST", url, data);
  }

  /**
   * PUT request
   */
  put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    return this.request("PUT", url, data);
  }

  /**
   * PATCH request
   */
  patch<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    return this.request("PATCH", url, data);
  }

  /**
   * DELETE request
   */
  delete<T = any>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    return this.request("DELETE", url);
  }
}

// Export singleton instance
export const api = new ApiClient();
