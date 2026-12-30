import { SiteDataBundle } from '../types';
import {
  SEED_ADSENSE_SETTINGS,
  SEED_ANALYTICS_SETTINGS,
  SEED_ARTICLES,
  SEED_FAQS,
  SEED_MEDIA,
  SEED_NAVIGATION,
  SEED_PAGES,
  SEED_SITE_SETTINGS,
} from './contentSeed';
import { SEED_CATEGORIES, SEED_TOOLS } from './toolsSeed';

export const DEFAULT_SITE_DATA: SiteDataBundle = {
  categories: SEED_CATEGORIES,
  tools: SEED_TOOLS,
  articles: SEED_ARTICLES,
  pages: SEED_PAGES,
  faqs: SEED_FAQS,
  siteSettings: SEED_SITE_SETTINGS,
  adsenseSettings: SEED_ADSENSE_SETTINGS,
  navigation: SEED_NAVIGATION,
  media: SEED_MEDIA,
  analyticsSettings: SEED_ANALYTICS_SETTINGS,
};

export * from './toolsSeed';
export * from './contentSeed';
