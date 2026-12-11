import { fetchPublicTownData } from './publicData.js';

/**
 * Compatibility helper for layout and server components requesting public metrics and alerts.
 * Strictly avoids returning fabricated baseline statistics when the backend is unavailable.
 */
export async function fetchTownStats() {
  const publicData = await fetchPublicTownData();

  return {
    statsAvailable: publicData.statsAvailable,
    announcementAvailable: publicData.announcementAvailable,
    metrics: publicData.metrics,
    activeAnnouncement: publicData.activeAnnouncement,
    upcomingHoliday: publicData.upcomingHoliday,
    syncedAt: publicData.syncedAt,
  };
}
