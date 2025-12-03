export interface Prize {
  id: number;
  label: string;
  description?: string; // For longer text like the homework reward
  color: string;
  icon: string;
}

export interface CongratulatoryResponse {
  message: string;
}
