export interface TrackingApiResponse {
  success: boolean;
  data: {
    code: "found" | "not_found" | "bad_request" | string;
    status?: number;
    statusText?: string;
    result: TrackingResult | null;
  };
}

export interface TrackingResult {
  version: string;
  tracking_id: string;
  eta: string | null;
  buffered_eta: string | null;
  public_eta: string | null;
  driver_name: string;
  client_code: string;
  service_type: string;
  subsidiary: string;
  is_green_task: boolean;
  allow_cancel: boolean;
  allow_reschedule: boolean;
  can_reschedule: boolean;
  can_cancel: boolean;
  last_status: StatusEvent | Record<string, never>;
  status_list: StatusEvent[];
}

export interface StatusEvent {
  timestamp: number;
  status: number;
  label: string;
  step: number;
  isDelivered: boolean;
  showEta: boolean;
  etaType: string;
  hidden: boolean;
  canReschedule: boolean;
  canCancel: boolean;
  package_location?: {
    address?: {
      city?: string;
      state_province?: string;
      country?: string;
      country_code?: string;
      timezone?: string;
      event_local_time?: string;
    };
  };
  driver?: {
    status: number;
    serviceType: string;
    label: { en: string; fr: string; nl?: string };
  };
  client?: {
    status: number;
    label: { en: string; fr: string; nl?: string };
  };
  labels?: {
    status: number;
    shortLabel: { en: string; fr: string; nl?: string };
    longLabel: { en: string; fr: string; nl?: string };
  };
}
