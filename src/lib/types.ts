export type Role = 'admin' | 'agent' | 'customer';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId: string;
}

export interface Plan {
  id: string;
  name: string;
  priceMonthly: number;
  currency: string;
  highlighted: boolean;
  features: string[];
}