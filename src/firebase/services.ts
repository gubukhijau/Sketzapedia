import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import {
  AdsenseSettings,
  AdminUser,
  AnalyticsSettings,
  Article,
  Category,
  ContactMessage,
  FaqRecord,
  MediaItem,
  NavigationItem,
  SiteDataBundle,
  SiteSettings,
  StaticPage,
  Tool,
} from '../types';
import { safeId, truncate } from '../lib/format';
import { db, handleFirestoreError, OperationType, storage } from './config';

function nowIso(): string {
  return new Date().toISOString();
}

export async function fetchPublicCatalog(): Promise<Partial<SiteDataBundle>> {
  const result: Partial<SiteDataBundle> = {};

  const safeFetch = async <T>(fn: () => Promise<T>): Promise<T | null> => {
    try {
      return await fn();
    } catch {
      return null;
    }
  };

  const [
    catSnap,
    toolSnap,
    artSnap,
    pageSnap,
    faqSnap,
    navSnap,
    siteDoc,
    adsDoc,
    analyticsDoc,
  ] = await Promise.all([
    safeFetch(() =>
      getDocs(query(collection(db, 'categories'), where('isPublished', '==', true), limit(30))),
    ),
    safeFetch(() =>
      getDocs(query(collection(db, 'tools'), where('isPublished', '==', true), limit(100))),
    ),
    safeFetch(() =>
      getDocs(query(collection(db, 'articles'), where('status', '==', 'published'), limit(60))),
    ),
    safeFetch(() =>
      getDocs(query(collection(db, 'pages'), where('isPublished', '==', true), limit(20))),
    ),
    safeFetch(() =>
      getDocs(query(collection(db, 'faqs'), where('isPublished', '==', true), limit(50))),
    ),
    safeFetch(() =>
      getDocs(query(collection(db, 'navigation'), where('isVisible', '==', true), limit(40))),
    ),
    safeFetch(() => getDoc(doc(db, 'site_settings', 'main'))),
    safeFetch(() => getDoc(doc(db, 'adsense_settings', 'main'))),
    safeFetch(() => getDoc(doc(db, 'analytics_settings', 'main'))),
  ]);

  if (catSnap && !catSnap.empty) {
    result.categories = catSnap.docs
      .map((d) => ({ ...(d.data() as Category), id: d.id }))
      .sort((a, b) => a.order - b.order);
  }
  if (toolSnap && !toolSnap.empty) {
    result.tools = toolSnap.docs
      .map((d) => ({ ...(d.data() as Tool), id: d.id }))
      .sort((a, b) => a.number.localeCompare(b.number));
  }
  if (artSnap && !artSnap.empty) {
    result.articles = artSnap.docs
      .map((d) => ({ ...(d.data() as Article), id: d.id }))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }
  if (pageSnap && !pageSnap.empty) {
    result.pages = pageSnap.docs.map((d) => ({ ...(d.data() as StaticPage), id: d.id }));
  }
  if (faqSnap && !faqSnap.empty) {
    result.faqs = faqSnap.docs
      .map((d) => ({ ...(d.data() as FaqRecord), id: d.id }))
      .sort((a, b) => a.order - b.order);
  }
  if (navSnap && !navSnap.empty) {
    result.navigation = navSnap.docs
      .map((d) => ({ ...(d.data() as NavigationItem), id: d.id }))
      .sort((a, b) => a.order - b.order);
  }
  if (siteDoc && siteDoc.exists()) {
    result.siteSettings = siteDoc.data() as SiteSettings;
  }
  if (adsDoc && adsDoc.exists()) {
    result.adsenseSettings = adsDoc.data() as AdsenseSettings;
  }
  if (analyticsDoc && analyticsDoc.exists()) {
    result.analyticsSettings = analyticsDoc.data() as AnalyticsSettings;
  }

  return result;
}

export async function fetchAdminCollection<T extends { id: string }>(
  colName: string,
  maxItems = 100,
): Promise<T[]> {
  try {
    const snap = await getDocs(query(collection(db, colName), limit(maxItems)));
    return snap.docs.map((d) => ({ ...(d.data() as T), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colName);
  }
}

export async function checkIsAdminRecord(uid: string): Promise<AdminUser | null> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    if (!snap.exists()) return null;
    return snap.data() as AdminUser;
  } catch {
    return null;
  }
}

export async function registerSelfAsBootstrappedAdmin(admin: AdminUser): Promise<void> {
  const path = `admins/${admin.uid}`;
  try {
    await setDoc(doc(db, 'admins', admin.uid), {
      uid: admin.uid,
      email: truncate(admin.email, 180),
      displayName: truncate(admin.displayName || 'Administrator', 120),
      role: 'super_admin',
      createdAt: admin.createdAt || nowIso(),
      updatedAt: nowIso(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveCategory(category: Category): Promise<void> {
  const path = `categories/${category.id}`;
  try {
    await setDoc(doc(db, 'categories', category.id), {
      ...category,
      name: truncate(category.name, 120),
      shortName: truncate(category.shortName, 60),
      description: truncate(category.description, 500),
      updatedAt: nowIso(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCategory(id: string): Promise<void> {
  const path = `categories/${id}`;
  try {
    await deleteDoc(doc(db, 'categories', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveTool(tool: Tool): Promise<void> {
  const path = `tools/${tool.id}`;
  try {
    await setDoc(doc(db, 'tools', tool.id), {
      ...tool,
      title: truncate(tool.title, 140),
      shortDescription: truncate(tool.shortDescription, 300),
      intro: truncate(tool.intro, 1500),
      formulaNote: truncate(tool.formulaNote, 1500),
      exampleUsage: truncate(tool.exampleUsage, 1500),
      assumptions: truncate(tool.assumptions, 1500),
      seoTitle: truncate(tool.seoTitle, 160),
      seoDescription: truncate(tool.seoDescription, 320),
      instructions: (tool.instructions || []).slice(0, 15),
      faqs: (tool.faqs || []).slice(0, 12),
      updatedAt: nowIso(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteTool(id: string): Promise<void> {
  const path = `tools/${id}`;
  try {
    await deleteDoc(doc(db, 'tools', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveArticle(article: Article): Promise<void> {
  const path = `articles/${article.id}`;
  try {
    await setDoc(doc(db, 'articles', article.id), {
      ...article,
      title: truncate(article.title, 200),
      excerpt: truncate(article.excerpt, 450),
      content: truncate(article.content, 30000),
      tags: (article.tags || []).slice(0, 10),
      featuredImage: truncate(article.featuredImage, 500),
      imageAlt: truncate(article.imageAlt, 200),
      author: truncate(article.author, 120),
      seoTitle: truncate(article.seoTitle, 160),
      seoDescription: truncate(article.seoDescription, 320),
      canonicalUrl: truncate(article.canonicalUrl, 300),
      updatedAt: nowIso(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteArticle(id: string): Promise<void> {
  const path = `articles/${id}`;
  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function savePage(page: StaticPage): Promise<void> {
  const path = `pages/${page.id}`;
  try {
    await setDoc(doc(db, 'pages', page.id), {
      ...page,
      title: truncate(page.title, 160),
      content: truncate(page.content, 25000),
      seoTitle: truncate(page.seoTitle, 160),
      seoDescription: truncate(page.seoDescription, 320),
      updatedAt: nowIso(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveNavigationItem(item: NavigationItem): Promise<void> {
  const path = `navigation/${item.id}`;
  try {
    await setDoc(doc(db, 'navigation', item.id), {
      ...item,
      label: truncate(item.label, 60),
      path: truncate(item.path, 200),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteNavigationItem(id: string): Promise<void> {
  const path = `navigation/${id}`;
  try {
    await deleteDoc(doc(db, 'navigation', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  const path = 'site_settings/main';
  try {
    await setDoc(doc(db, 'site_settings', 'main'), {
      ...settings,
      brandName: truncate(settings.brandName, 80),
      domain: truncate(settings.domain, 120),
      tagline: truncate(settings.tagline, 160),
      contactEmail: truncate(settings.contactEmail, 180),
      defaultSeoTitle: truncate(settings.defaultSeoTitle, 160),
      defaultSeoDescription: truncate(settings.defaultSeoDescription, 320),
      robotsTxt: truncate(settings.robotsTxt, 2000),
      updatedAt: nowIso(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveAdsenseSettings(settings: AdsenseSettings): Promise<void> {
  const path = 'adsense_settings/main';
  try {
    await setDoc(doc(db, 'adsense_settings', 'main'), {
      ...settings,
      publisherId: truncate(settings.publisherId, 64),
      homepageSlotId: truncate(settings.homepageSlotId, 64),
      categorySlotId: truncate(settings.categorySlotId, 64),
      toolSlotId: truncate(settings.toolSlotId, 64),
      blogSlotId: truncate(settings.blogSlotId, 64),
      updatedAt: nowIso(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveAnalyticsSettings(settings: AnalyticsSettings): Promise<void> {
  const path = 'analytics_settings/main';
  try {
    await setDoc(doc(db, 'analytics_settings', 'main'), {
      ...settings,
      gaMeasurementId: truncate(settings.gaMeasurementId, 40),
      updatedAt: nowIso(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveMediaItem(item: MediaItem): Promise<void> {
  const path = `media/${item.id}`;
  try {
    await setDoc(doc(db, 'media', item.id), {
      ...item,
      title: truncate(item.title, 160),
      url: truncate(item.url, 600),
      altText: truncate(item.altText, 220),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteMediaItem(id: string): Promise<void> {
  const path = `media/${id}`;
  try {
    await deleteDoc(doc(db, 'media', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function uploadMediaFile(file: File, uploadedBy: string): Promise<MediaItem> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
  const storageRef = ref(storage, `media/${Date.now()}-${safeName}`);
  await uploadBytes(storageRef, file, { contentType: file.type });
  const url = await getDownloadURL(storageRef);
  const item: MediaItem = {
    id: safeId('media'),
    title: file.name.replace(/\.[^.]+$/, ''),
    url,
    altText: file.name.replace(/\.[^.]+$/, ''),
    mimeType: file.type || 'image/jpeg',
    uploadedBy,
    createdAt: nowIso(),
  };
  await saveMediaItem(item);
  return item;
}

export async function submitContactMessage(msg: ContactMessage): Promise<void> {
  const id = safeId('msg');
  const path = `contact_messages/${id}`;
  try {
    await setDoc(doc(db, 'contact_messages', id), {
      name: truncate(msg.name.trim(), 120),
      email: truncate(msg.email.trim(), 180),
      subject: truncate(msg.subject.trim(), 180),
      message: truncate(msg.message.trim(), 3000),
      createdAt: nowIso(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'contact_messages'), orderBy('createdAt', 'desc'), limit(50)),
    );
    return snap.docs.map((d) => ({ ...(d.data() as ContactMessage), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'contact_messages');
  }
}

export async function deleteContactMessage(id: string): Promise<void> {
  const path = `contact_messages/${id}`;
  try {
    await deleteDoc(doc(db, 'contact_messages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedInitialCmsData(bundle: SiteDataBundle): Promise<number> {
  let count = 0;
  const batch = writeBatch(db);
  const updatedAt = nowIso();

  for (const cat of bundle.categories) {
    batch.set(doc(db, 'categories', cat.id), { ...cat, updatedAt });
    count++;
  }
  for (const tool of bundle.tools) {
    batch.set(doc(db, 'tools', tool.id), { ...tool, updatedAt });
    count++;
  }
  for (const art of bundle.articles) {
    batch.set(doc(db, 'articles', art.id), { ...art, updatedAt });
    count++;
  }
  for (const pg of bundle.pages) {
    batch.set(doc(db, 'pages', pg.id), { ...pg, updatedAt });
    count++;
  }
  for (const faq of bundle.faqs) {
    batch.set(doc(db, 'faqs', faq.id), faq);
    count++;
  }
  for (const nav of bundle.navigation) {
    batch.set(doc(db, 'navigation', nav.id), nav);
    count++;
  }
  for (const med of bundle.media) {
    batch.set(doc(db, 'media', med.id), med);
    count++;
  }
  batch.set(doc(db, 'site_settings', 'main'), { ...bundle.siteSettings, updatedAt });
  batch.set(doc(db, 'adsense_settings', 'main'), { ...bundle.adsenseSettings, updatedAt });
  batch.set(doc(db, 'analytics_settings', 'main'), { ...bundle.analyticsSettings, updatedAt });
  count += 3;

  try {
    await batch.commit();
    return count;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
  }
}
