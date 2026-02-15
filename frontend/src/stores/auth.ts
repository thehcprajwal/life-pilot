import { defineStore } from 'pinia';
import { supabase } from '../supabase';
import { ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null);
    const session = ref(null);

    const initialize = async () => {
        const { data } = await supabase.auth.getSession();
        session.value = data.session;
        user.value = data.session?.user ?? null;

        supabase.auth.onAuthStateChange((_event, _session) => {
            session.value = _session;
            user.value = _session?.user ?? null;
        });
    };

    const signIn = async (email: string) => {
        const { error } = await supabase.auth.signInWithOtp({ email });
        if (error) throw error;
    };

    const signOut = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        user.value = null;
        session.value = null;
    };

    return {
        user,
        session,
        initialize,
        signIn,
        signOut,
    };
});
