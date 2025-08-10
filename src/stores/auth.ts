import { supabase } from "@/lib/supabaseClient";
import { profileQuery } from "@/utils/supaQueries";
import type { User, Session } from "@supabase/supabase-js";
import type { Tables } from "database/types";

export const useAuthStore = defineStore('auth-store', () => {
  const user = ref<User | null>(null);
  const profile = ref<Tables<'profiles'> | null>(null);
  const isTrackingAuthChanges = ref(false);

  const setAuth = async (userSession: null | Session = null) => {
    if (!userSession) {
      user.value = null;
      profile.value = null;
      return;
    }

    user.value = userSession.user;
    await setProfile();
  };

  const setProfile = async () => {
    if (!user.value) {
      profile.value = null;
      return;
    }

    if (!profile.value || profile.value.id !== user.value.id) {
      const { data } = await profileQuery({ column: 'id', value: user.value.id });
      profile.value = data || null;
    }
  };

  const getSession = async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session?.user) await setAuth(data.session);
  };

  const trackAuthChanges = () => {
    if (isTrackingAuthChanges.value) return;

    isTrackingAuthChanges.value = true;

    supabase.auth.onAuthStateChange((event, session) => {
      setTimeout(async () => {
        // REV this is a workaround to ensure the auth state is updated before the next navigation
        // This is necessary because the auth state change might not be immediately reflected in the store
        await useAuthStore().setAuth(session);
      }, 0);
    });
  };

  return { user, profile, setAuth, getSession, trackAuthChanges };
});

// REV Enables HMR for the store
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot))
}
