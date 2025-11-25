/**
 * LocalStorage utility untuk persistent data storage
 * Data tidak akan hilang saat reload halaman
 */

export const storage = {
  /**
   * Ambil data dari localStorage
   * @param key - Storage key
   * @param defaultValue - Default value jika data tidak ada
   * @returns Parsed data atau default value
   */
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      if (item === null) {
        return defaultValue;
      }
      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Error reading from localStorage (${key}):`, error);
      return defaultValue;
    }
  },

  /**
   * Simpan data ke localStorage
   * @param key - Storage key
   * @param value - Data yang akan disimpan
   */
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving to localStorage (${key}):`, error);
    }
  },

  /**
   * Hapus data dari localStorage
   * @param key - Storage key
   */
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage (${key}):`, error);
    }
  },

  /**
   * Hapus semua data
   */
  clear: (): void => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};

// Storage keys constants
export const STORAGE_KEYS = {
  PATIENTS: 'klinik_patients',
  VISITS: 'klinik_visits',
  PRESCRIPTIONS: 'klinik_prescriptions',
  DRUGS: 'klinik_drugs',
  COMPLAINTS: 'klinik_complaints',
  TRANSACTIONS: 'klinik_transactions',
  CURRENT_USER: 'klinik_current_user'
} as const;
