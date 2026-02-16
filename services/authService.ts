
import { storageService } from './storageService';

const DUMMY_TOKEN = 'nova_session_active';

export const authService = {
  /**
   * Simplified login that accepts any non-empty email and password.
   */
  async login(email: string, password: string): Promise<{ success: boolean; token?: string; error?: string }> {
    // Small delay for UX feel
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email.trim() && password.trim()) {
      storageService.saveAuth({ isAuthenticated: true });
      localStorage.setItem('nova_token', DUMMY_TOKEN);
      return { success: true, token: DUMMY_TOKEN };
    }

    return { success: false, error: 'Please enter both email and password.' };
  },

  /**
   * Clears session and simulated token.
   */
  async logout(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    storageService.clearAuth();
    localStorage.removeItem('nova_token');
  },

  /**
   * Verifies the existing session.
   */
  async checkAuth(): Promise<boolean> {
    const auth = storageService.getAuth();
    const token = localStorage.getItem('nova_token');
    
    // Check if session flag exists
    if (auth?.isAuthenticated && token === DUMMY_TOKEN) {
      return true;
    }
    return false;
  }
};
