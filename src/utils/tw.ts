import { create } from 'tailwind-rn';
import styles from '../../styles.json';

/**
 * Create tailwind function with styles
 * tailwind-rn requires calling create() with the styles JSON
 */
const tailwind = create(styles);

/**
 * Tailwind utility function for React Native
 * Usage: tw('bg-blue-500 p-4')
 * 
 * This replaces className prop usage with style prop
 */
export const tw = (classes: string) => tailwind(classes);
