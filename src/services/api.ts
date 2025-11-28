import axios, { AxiosInstance } from 'axios';
import { Outlet } from '@/types/outlet';

/**
 * API Service for NestJS Backend
 * All API calls should go through this service instead of direct Supabase access
 */
class ApiService {
  private client: AxiosInstance;

  constructor() {
    const baseURL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';
    
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor for auth token (when auth is implemented)
    this.client.interceptors.request.use(
      (config) => {
        // TODO: Add auth token from storage
        // const token = await AsyncStorage.getItem('auth_token');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Get all outlets
   */
  async getOutlets(): Promise<Outlet[]> {
    const response = await this.client.get<Outlet[]>('/outlets');
    return response.data;
  }

  /**
   * Get outlet by ID
   */
  async getOutletById(id: string): Promise<Outlet> {
    const response = await this.client.get<Outlet>(`/outlets/${id}`);
    return response.data;
  }

  /**
   * Get menu items for an outlet
   */
  async getOutletMenu(outletId: string): Promise<any[]> {
    const response = await this.client.get<any[]>(`/outlets/${outletId}/menu`);
    return response.data;
  }

  /**
   * Search outlets
   */
  async searchOutlets(query: string): Promise<Outlet[]> {
    const response = await this.client.get<Outlet[]>('/outlets/search', {
      params: { q: query },
    });
    return response.data;
  }

  /**
   * Get outlets by category
   */
  async getOutletsByCategory(category: 'street' | 'restaurant' | 'theatre'): Promise<Outlet[]> {
    const response = await this.client.get<Outlet[]>('/outlets', {
      params: { type: category },
    });
    return response.data;
  }
}

export const apiService = new ApiService();

