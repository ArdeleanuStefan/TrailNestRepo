import { useEffect, useState } from 'react';
import { trailsApi, glampingApi } from '@/api';
import { useUserStore } from '@/stores/userStore';
import type { Glamping, Trail } from '@/types';

export function useFavoriteTrails() {
  const trailIds = useUserStore((s) => s.user.favorites.trails);
  const idsKey = trailIds.join(',');
  const [trails, setTrails] = useState<Trail[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const ids = idsKey ? idsKey.split(',') : [];

    if (ids.length === 0) {
      setTrails([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    trailsApi.getByIds(ids).then((data) => {
      if (!cancelled) {
        setTrails(data);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  return { trails, loading };
}

export function useFavoriteGlamping() {
  const glampingIds = useUserStore((s) => s.user.favorites.glamping);
  const idsKey = glampingIds.join(',');
  const [glamping, setGlamping] = useState<Glamping[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const ids = idsKey ? idsKey.split(',') : [];

    if (ids.length === 0) {
      setGlamping([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    glampingApi.getByIds(ids).then((data) => {
      if (!cancelled) {
        setGlamping(data);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  return { glamping, loading };
}
