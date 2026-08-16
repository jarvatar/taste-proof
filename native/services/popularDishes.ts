import { useCallback, useEffect, useMemo, useState } from "react";
import type { AuthorizedPopularDish, AuthorizedPopularDishPage } from "@/lib/types";

/** Preview stays empty until an authenticated backend returns current eligible popularity aggregates for this place. */
export const previewPopularDishRepository = {
  async listAuthorizedPopularDishes(): Promise<AuthorizedPopularDishPage> {
    return { items: [], source: "preview-no-server" };
  }
};

export function usePopularDishes(placeId: string) {
  const [page, setPage] = useState<AuthorizedPopularDishPage>({ items: [], source: "preview-no-server" });
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => { setLoading(true); try { setPage(await previewPopularDishRepository.listAuthorizedPopularDishes()); } finally { setLoading(false); } }, []);
  useEffect(() => { void refresh(); }, [placeId, refresh]);
  const activeItems = useMemo(() => page.items.filter((item) => Number.isFinite(Date.parse(item.expiresAt)) && Date.parse(item.expiresAt) > Date.now()), [page.items]);
  return { items: activeItems, loading, source: page.source, refresh };
}
