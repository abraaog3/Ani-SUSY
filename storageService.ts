
// A mock storage service that uses localStorage to mimic the window.storage API.

const USER_PREFIX = 'enos_rsvp_user_';
const GLOBAL_PREFIX = 'enos_rsvp_global_';

export const storage = {
  get: async (key: string, isGlobal: boolean): Promise<{ value: string } | null> => {
    try {
      const storageKey = (isGlobal ? GLOBAL_PREFIX : USER_PREFIX) + key;
      const value = localStorage.getItem(storageKey);
      if (value !== null) {
        return { value };
      }
      return null;
    } catch (error) {
      console.error('Storage GET error:', error);
      return null;
    }
  },

  set: async (key: string, value: string, isGlobal: boolean): Promise<void> => {
    try {
      const storageKey = (isGlobal ? GLOBAL_PREFIX : USER_PREFIX) + key;
      localStorage.setItem(storageKey, value);
    } catch (error) {
      console.error('Storage SET error:', error);
      throw error;
    }
  },
  
  list: async (prefixFilter: string, isGlobal: boolean): Promise<{ keys: string[] } | null> => {
    try {
      const storagePrefix = (isGlobal ? GLOBAL_PREFIX : USER_PREFIX);
      const searchPrefix = storagePrefix + prefixFilter;
      const logicalKeys: string[] = [];

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(searchPrefix)) {
          const logicalKey = key.substring(storagePrefix.length);
          logicalKeys.push(logicalKey);
        }
      }
      return { keys: logicalKeys };
    } catch (error) {
      console.error('Storage LIST error:', error);
      return null;
    }
  }
};