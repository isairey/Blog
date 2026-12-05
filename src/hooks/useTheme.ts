
/**
 * useTheme
 *
 * Punto de acceso al sistema de temas de DevBlog.
 *
 * Permite acceder al tema actual y modificarlo
 * mediante ThemeContext.
 *
 * Los temas disponibles son:
 * - light: tema claro.
 * - dark: tema oscuro.
 * - system: utiliza la preferencia del dispositivo.
 */

export {
  useTheme,
} from '../context/ThemeContext';

export type {
  Theme,
} from '../context/ThemeContext';
