export type CertificationStatus = 'Active' | 'Expired' | 'Suspended';

export interface CertifiedClient {
  id: string;
  logoUrl: string | null;
  clientName: string;
  certificationNumber: string;
  issueDate: string;   // ISO date string
  expiryDate: string;  // ISO date string
  products: string[];
  address: string;
  standard: string;
  category: string;
  status: CertificationStatus;
}

export interface CertifiedClientsMeta {
  organization: string;
  lastUpdated: string; // ISO date string
  totalCertifiedClients: number;
}

export interface CertifiedClientsResponse {
  meta: CertifiedClientsMeta;
  clients: CertifiedClient[];
}
