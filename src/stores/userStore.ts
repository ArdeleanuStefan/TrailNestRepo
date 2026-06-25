import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { defaultUser } from '@/data/mockUser';
import type { User, GroupTrip, Reservation } from '@/types';

interface UserState {
  user: User;
  toggleFavoriteTrail: (trailId: string) => void;
  toggleFavoriteGlamping: (glampingId: string) => void;
  isTrailFavorite: (trailId: string) => boolean;
  isGlampingFavorite: (glampingId: string) => boolean;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addReservation: (reservation: Reservation) => void;
  addGroupTrip: (trip: Omit<GroupTrip, 'id'>) => void;
  updateProfile: (updates: Partial<Pick<User, 'name' | 'age' | 'bio' | 'location' | 'avatar'>>) => void;
  updatePreferences: (prefs: Partial<User['preferences']>) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: defaultUser,

      toggleFavoriteTrail: (trailId) =>
        set((state) => {
          const trails = state.user.favorites.trails;
          const next = trails.includes(trailId)
            ? trails.filter((id) => id !== trailId)
            : [...trails, trailId];
          return { user: { ...state.user, favorites: { ...state.user.favorites, trails: next } } };
        }),

      toggleFavoriteGlamping: (glampingId) =>
        set((state) => {
          const glamping = state.user.favorites.glamping;
          const next = glamping.includes(glampingId)
            ? glamping.filter((id) => id !== glampingId)
            : [...glamping, glampingId];
          return { user: { ...state.user, favorites: { ...state.user.favorites, glamping: next } } };
        }),

      isTrailFavorite: (trailId) => get().user.favorites.trails.includes(trailId),
      isGlampingFavorite: (glampingId) => get().user.favorites.glamping.includes(glampingId),

      markNotificationRead: (id) =>
        set((state) => ({
          user: {
            ...state.user,
            notifications: state.user.notifications.map((n) =>
              n.id === id ? { ...n, read: true } : n,
            ),
          },
        })),

      markAllNotificationsRead: () =>
        set((state) => ({
          user: {
            ...state.user,
            notifications: state.user.notifications.map((n) => ({ ...n, read: true })),
          },
        })),

      addReservation: (reservation) =>
        set((state) => ({
          user: { ...state.user, reservations: [...state.user.reservations, reservation] },
        })),

      addGroupTrip: (trip) =>
        set((state) => ({
          user: {
            ...state.user,
            groupTrips: [
              ...state.user.groupTrips,
              { ...trip, id: `trip-${Date.now()}` },
            ],
          },
        })),

      updateProfile: (updates) =>
        set((state) => ({ user: { ...state.user, ...updates } })),

      updatePreferences: (prefs) =>
        set((state) => ({
          user: { ...state.user, preferences: { ...state.user.preferences, ...prefs } },
        })),
    }),
    {
      name: 'trailnest-user',
      version: 2,
      migrate: (persisted: unknown, version: number) => {
        if (version < 2) {
          return { user: defaultUser };
        }
        return persisted as { user: User };
      },
    },
  ),
);
