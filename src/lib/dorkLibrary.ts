import { Dork } from '../types';

export const DORK_LIBRARY: Dork[] = [
  // Subdomains
  {
    id: 'sub-1',
    name: 'Broad Subdomain Search',
    description: 'Find all indexed subdomains for the target.',
    query: 'site:*.{domain}',
    category: 'Subdomains'
  },
  {
    id: 'sub-2',
    name: 'Exclude Common Subdomain',
    description: 'Find subdomains excluding the main www site.',
    query: 'site:*.{domain} -www',
    category: 'Subdomains'
  },
  {
    id: 'sub-3',
    name: 'Dev/Staging Environments',
    description: 'Specific search for development and staging environments.',
    query: 'site:*.{domain} inurl:dev | inurl:staging | inurl:test',
    category: 'Subdomains'
  },
  
  // Files
  {
    id: 'file-1',
    name: 'Sensitive PDF Documents',
    description: 'Search for potentially sensitive PDF files.',
    query: 'site:{domain} filetype:pdf "confidential" | "internal" | "restricted"',
    category: 'Files'
  },
  {
    id: 'file-2',
    name: 'Excel/CSV Data Sheets',
    description: 'Find spreadsheet files which might contain data.',
    query: 'site:{domain} filetype:xls | filetype:xlsx | filetype:csv',
    category: 'Files'
  },
  {
    id: 'file-3',
    name: 'Backup Files',
    description: 'Find common backup file extensions.',
    query: 'site:{domain} filetype:bak | filetype:old | filetype:backup | filetype:zip | filetype:tar | filetype:gz',
    category: 'Files'
  },

  // Config
  {
    id: 'conf-1',
    name: 'Environment Variables',
    description: 'Search for exposed .env files.',
    query: 'site:{domain} ".env" | "env" | ".git" | ".svn"',
    category: 'Config'
  },
  {
    id: 'conf-2',
    name: 'PHP Configuration',
    description: 'Search for phpinfo() pages.',
    query: 'site:{domain} ext:php "phpinfo()"',
    category: 'Config'
  },
  {
    id: 'conf-3',
    name: 'WordPress Config',
    description: 'Find exposed wp-config.php files.',
    query: 'site:{domain} inurl:wp-config.php.txt | inurl:wp-config.bak',
    category: 'Config'
  },

  // Databases
  {
    id: 'db-1',
    name: 'SQL Dumps',
    description: 'Search for SQL database dumps.',
    query: 'site:{domain} filetype:sql | filetype:db | filetype:mdb',
    category: 'Database'
  },
  {
    id: 'db-2',
    name: 'MongoDB Express',
    description: 'Search for MongoDB administrative interfaces.',
    query: 'site:{domain} intitle:"mongo-express"',
    category: 'Database'
  },

  // Directory Listing
  {
    id: 'dir-1',
    name: 'Open Directories',
    description: 'Find servers with directory listing enabled.',
    query: 'site:{domain} intitle:"index of /"',
    category: 'Directories'
  },
  {
    id: 'dir-2',
    name: 'Common Data Dirs',
    description: 'Search for specific data directories.',
    query: 'site:{domain} intitle:"index of /" "backup" | "uploads" | "private"',
    category: 'Directories'
  },

  // Login
  {
    id: 'login-1',
    name: 'Admin Panels',
    description: 'Find common login and admin page patterns.',
    query: 'site:{domain} inurl:admin | inurl:login | inurl:wp-admin | inurl:dashboard',
    category: 'Login'
  },
  {
    id: 'login-2',
    name: 'Control Panels',
    description: 'Search for cPanel, Plesk, etc.',
    query: 'site:{domain} intitle:"cPanel" | intitle:"Plesk" | intitle:"DirectAdmin"',
    category: 'Login'
  }
];
