import type { MetadataRoute } from 'next';
import { loadDataset } from '@/lib/data';
import { AREA_OPTIONS } from '@/lib/schema';
import { getSiteUrl } from '@/lib/site';
import { CLIMB_FEATURES } from '@/lib/features';
import { getAllEnGuides } from '@/lib/en-guides';
import { EN_AREA_GUIDES } from '@/lib/en-areas';
import { EN_RAIL_LINES } from '@/lib/en-lines';
import { RAIL_LINES } from '@/lib/lines';
import { getAllClimbTips } from '@/lib/tips';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const { gyms, eventsUpdatedAt } = loadDataset();
  const lastModified = new Date(eventsUpdatedAt);
  const validLastMod = Number.isNaN(lastModified.getTime()) ? new Date() : lastModified;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: validLastMod,
      changeFrequency: 'hourly',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/hold-changes`,
      lastModified: validLastMod,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/late-night`,
      lastModified: validLastMod,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/year-end`,
      lastModified: validLastMod,
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/prices`,
      lastModified: validLastMod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/gear`,
      lastModified: validLastMod,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/en`,
      lastModified: validLastMod,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${siteUrl}/en/guides`,
      lastModified: validLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/en/lines`,
      lastModified: validLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/en/areas`,
      lastModified: validLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/lines`,
      lastModified: validLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/features`,
      lastModified: validLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/tips`,
      lastModified: validLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: validLastMod,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: validLastMod,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: validLastMod,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/en/privacy`,
      lastModified: validLastMod,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];

  const areaPages: MetadataRoute.Sitemap = AREA_OPTIONS.map((area) => ({
    url: `${siteUrl}/areas/${area.id}`,
    lastModified: validLastMod,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  const gymPages: MetadataRoute.Sitemap = gyms.map((gym) => ({
    url: `${siteUrl}/gyms/${gym.id}`,
    lastModified: validLastMod,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const featurePages: MetadataRoute.Sitemap = CLIMB_FEATURES.map((f) => ({
    url: `${siteUrl}/features/${f.slug}`,
    lastModified: validLastMod,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const tipPages: MetadataRoute.Sitemap = getAllClimbTips().map((t) => ({
    url: `${siteUrl}/tips/${t.slug}`,
    lastModified: new Date(t.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const linePages: MetadataRoute.Sitemap = RAIL_LINES.map((line) => ({
    url: `${siteUrl}/lines/${line.slug}`,
    lastModified: validLastMod,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const enGymPages: MetadataRoute.Sitemap = gyms.map((gym) => ({
    url: `${siteUrl}/en/gyms/${gym.id}`,
    lastModified: validLastMod,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const enGuidePages: MetadataRoute.Sitemap = getAllEnGuides().map((g) => ({
    url: `${siteUrl}/en/guides/${g.slug}`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const enLinePages: MetadataRoute.Sitemap = EN_RAIL_LINES.map((l) => ({
    url: `${siteUrl}/en/lines/${l.slug}`,
    lastModified: validLastMod,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const enAreaPages: MetadataRoute.Sitemap = EN_AREA_GUIDES.map((a) => ({
    url: `${siteUrl}/en/areas/${a.id}`,
    lastModified: validLastMod,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  return [
    ...staticPages,
    ...linePages,
    ...featurePages,
    ...tipPages,
    ...areaPages,
    ...gymPages,
    ...enGymPages,
    ...enGuidePages,
    ...enLinePages,
    ...enAreaPages,
  ];
}
