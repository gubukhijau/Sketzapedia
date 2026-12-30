import React from 'react';
import { useSiteData } from '../context/SiteDataContext';

type Placement = 'homepage' | 'category' | 'tool' | 'blog';

interface AdSlotProps {
  placement: Placement;
}

/**
 * Policy-safe Google AdSense container.
 * Never renders ads before approval, never uses fake Publisher IDs,
 * and respects global and per-page toggles from the CMS.
 */
export const AdSlot: React.FC<AdSlotProps> = ({ placement }) => {
  const { data } = useSiteData();
  const ads = data.adsenseSettings;

  if (!ads.enabled || !ads.approved) return null;
  if (!/^ca-pub-\d{10,20}$/.test(ads.publisherId.trim())) return null;

  const placementMap: Record<Placement, { active: boolean; slotId: string }> = {
    homepage: { active: ads.homepageEnabled, slotId: ads.homepageSlotId },
    category: { active: ads.categoryEnabled, slotId: ads.categorySlotId },
    tool: { active: ads.toolEnabled, slotId: ads.toolSlotId },
    blog: { active: ads.blogEnabled, slotId: ads.blogSlotId },
  };

  const config = placementMap[placement];
  if (!config.active || !config.slotId.trim()) return null;

  return (
    <aside
      aria-label="Ruang iklan"
      className="no-print mx-auto my-8 max-w-4xl border-y border-neutral-100 py-4 text-center"
    >
      <p className="mb-2 text-[11px] font-medium text-neutral-400">Iklan</p>
      <ins
        className="adsbygoogle block min-h-[90px]"
        data-ad-client={ads.publisherId.trim()}
        data-ad-slot={config.slotId.trim()}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
};
