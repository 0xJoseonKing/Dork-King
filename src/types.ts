export interface Dork {
  id: string;
  name: string;
  description: string;
  query: string;
  category: DorkCategory;
}

export type DorkCategory = 
  | 'Subdomains' 
  | 'Files' 
  | 'Config' 
  | 'Database' 
  | 'Login' 
  | 'Directories' 
  | 'Logs' 
  | 'Vulnerabilities';

export interface ScanResult {
  dorkId: string;
  url: string;
  status: 'pending' | 'success' | 'error';
}
