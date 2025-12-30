
const BIN_ID = '6920a82ed0ea881f40f73ecc';
const MASTER_KEY = '$2a$10$rvjSW.uRNLuZJNHOQepYQedUeVgRQeUKP1LQ2assDQUhHxmTtVu/G';
const BASE_URL = `https://api.jsonbin.io/v3/b/${BIN_ID}`;

const USER_PREFIX = 'hellen_rsvp_user_';

export const storage = {
  get: async (key: string, isGlobal: boolean): Promise<{ value: string } | null> => {
    if (!isGlobal) {
      const value = localStorage.getItem(USER_PREFIX + key);
      return value ? { value } : null;
    }

    try {
      const response = await fetch(`${BASE_URL}/latest`, {
        headers: { 'X-Master-Key': MASTER_KEY }
      });
      const data = await response.json();
      const record = data.record || {};
      const val = record[key];
      
      if (val === undefined) return null;
      
      return { 
        value: typeof val === 'string' ? val : JSON.stringify(val) 
      };
    } catch (error) {
      console.error('Erro ao buscar no JSON Bin:', error);
      return null;
    }
  },

  set: async (key: string, value: string, isGlobal: boolean): Promise<void> => {
    if (!isGlobal) {
      localStorage.setItem(USER_PREFIX + key, value);
      return;
    }

    try {
      const getRes = await fetch(`${BASE_URL}/latest`, {
        headers: { 'X-Master-Key': MASTER_KEY }
      });
      const currentData = await getRes.json();
      const record = currentData.record || {};

      try {
        // Tenta salvar como objeto se for JSON válido
        record[key] = JSON.parse(value);
      } catch {
        record[key] = value;
      }

      await fetch(BASE_URL, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Master-Key': MASTER_KEY
        },
        body: JSON.stringify(record)
      });
    } catch (error) {
      console.error('Erro ao salvar no JSON Bin:', error);
      throw error;
    }
  },
  
  list: async (prefixFilter: string, isGlobal: boolean): Promise<{ keys: string[] } | null> => {
    if (!isGlobal) {
      const keys: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(USER_PREFIX + prefixFilter)) {
          keys.push(k.substring(USER_PREFIX.length));
        }
      }
      return { keys };
    }

    try {
      const response = await fetch(`${BASE_URL}/latest`, {
        headers: { 'X-Master-Key': MASTER_KEY }
      });
      const data = await response.json();
      const record = data.record || {};
      const keys = Object.keys(record).filter(k => k.startsWith(prefixFilter));
      return { keys };
    } catch (error) {
      console.error('Erro ao listar no JSON Bin:', error);
      return null;
    }
  }
};
