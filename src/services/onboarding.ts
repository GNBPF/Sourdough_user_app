import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = '@sourdough:hasCompletedOnboarding';

/**
 * Onboarding service
 * Manages onboarding state using AsyncStorage
 */
export class OnboardingService {
  /**
   * Check if user has completed onboarding
   * @returns Promise<boolean>
   */
  static async hasCompletedOnboarding(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(ONBOARDING_KEY);
      return value === 'true';
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      return false;
    }
  }

  /**
   * Mark onboarding as completed
   * @returns Promise<void>
   */
  static async completeOnboarding(): Promise<void> {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    } catch (error) {
      console.error('Error saving onboarding status:', error);
    }
  }

  /**
   * Reset onboarding (for testing)
   * @returns Promise<void>
   */
  static async resetOnboarding(): Promise<void> {
    try {
      await AsyncStorage.removeItem(ONBOARDING_KEY);
    } catch (error) {
      console.error('Error resetting onboarding:', error);
    }
  }
}

