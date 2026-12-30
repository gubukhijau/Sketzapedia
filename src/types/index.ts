export type AdminRole = 'super_admin' | 'editor';

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: AdminRole;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  order: number;
  isPublished: boolean;
  updatedAt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Tool {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  intro: string;
  categoryId: string;
  isPopular: boolean;
  isFeatured: boolean;
  isRecent: boolean;
  isPublished: boolean;
  instructions: string[];
  exampleUsage: string;
  formulaNote: string;
  assumptions: string;
  faqs: FaqItem[];
  seoTitle: string;
  seoDescription: string;
  hasDownload?: boolean;
  updatedAt: string;
}

export type ArticleStatus = 'draft' | 'published' | 'scheduled';

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  categoryId: string;
  tags: string[];
  featuredImage: string;
  imageAlt: string;
  author: string;
  readTimeMinutes: number;
  status: ArticleStatus;
  publishedAt: string;
  scheduledFor?: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  updatedAt: string;
}

export interface StaticPage {
  id: string;
  slug: string;
  title: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
  updatedAt: string;
}

export interface FaqRecord {
  id: string;
  question: string;
  answer: string;
  scope: string;
  order: number;
  isPublished: boolean;
}

export interface SiteSettings {
  brandName: string;
  domain: string;
  tagline: string;
  contactEmail: string;
  city: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  robotsTxt: string;
  socialInstagram: string;
  socialYoutube: string;
  socialTiktok: string;
  updatedAt: string;
}

export interface AdsenseSettings {
  enabled: boolean;
  approved: boolean;
  publisherId: string;
  homepageEnabled: boolean;
  homepageSlotId: string;
  categoryEnabled: boolean;
  categorySlotId: string;
  toolEnabled: boolean;
  toolSlotId: string;
  blogEnabled: boolean;
  blogSlotId: string;
  updatedAt: string;
}

export type NavLocation = 'header' | 'footer_main' | 'footer_legal';

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  location: NavLocation;
  order: number;
  isVisible: boolean;
}

export interface MediaItem {
  id: string;
  title: string;
  url: string;
  altText: string;
  mimeType: string;
  uploadedBy: string;
  createdAt: string;
}

export interface AnalyticsSettings {
  enabled: boolean;
  gaMeasurementId: string;
  anonymizeIp: boolean;
  updatedAt: string;
}

export interface RedirectRule {
  id: string;
  from: string;
  to: string;
  permanent: boolean;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface SiteDataBundle {
  categories: Category[];
  tools: Tool[];
  articles: Article[];
  pages: StaticPage[];
  faqs: FaqRecord[];
  siteSettings: SiteSettings;
  adsenseSettings: AdsenseSettings;
  navigation: NavigationItem[];
  media: MediaItem[];
  analyticsSettings: AnalyticsSettings;
}
