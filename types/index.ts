export interface Notification {
  id: string;
  event_id: string;
  type: string;
  title: string;
  description: string | null;
  action_url: string | null;
  target_user_id: string;
  user_id: string;
  is_read: boolean;
  created_at: string;
}

export interface SendEventPayload {
  type: string;
  title: string;
  targetUserId: string;
  description?: string;
  actionUrl?: string;
}

export interface HealthStatus {
  status: 'ok' | 'unhealthy';
  services?: {
    postgres: string;
    redis: string;
  };
  error?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface NotificationsResponse {
  success: boolean;
  data: Notification[];
  page: number;
}
