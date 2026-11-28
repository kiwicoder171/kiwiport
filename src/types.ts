export interface SocialLink {
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  location: string;
  bio: string;
  availability?: string;
  socials: SocialLink[];
}

export type SiteStatus = 'live' | 'beta' | 'archived';

export interface PublishedSite {
  id: string;
  title: string;
  url: string;
  repo?: string;
  description: string;
  category: string;
  year: string;
  status?: SiteStatus;
  featured?: boolean;
}

export interface PortfolioData {
  profile: Profile;
  sites: PublishedSite[];
}
