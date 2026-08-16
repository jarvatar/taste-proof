import { useCallback, useEffect, useMemo, useState } from "react";
import type { RestaurantHeatCheck, RestaurantHeatCheckPage } from "@/lib/types";

/** Preview stays empty until a server computes a vetted, expiring recent-review signal for the current viewer. */
export const previewRestaurantHeatCheckRepository = {
  async listRestaurantHeatChecks(): Promise<RestaurantHeatCheckPage> {
    return { items: [], source: "preview-no-server" };
  }
};

export function useRestaurantHeatChecks() {
  const [page, setPage] = useState<RestaurantHeatCheckPage>({ items: [], source: "preview-no-server" });
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setPage(await previewRestaurantHeatCheckRepository.listRestaurantHeatChecks());
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);
  const byPlaceId = useMemo(() => new Map<string, RestaurantHeatCheck>(page.items.map((signal) => [signal.placeId, signal])), [page.items]);
  return { byPlaceId, loading, source: page.source, refresh };
}
