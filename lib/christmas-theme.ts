/**
 * Seasonal presentation switch. Set NEXT_PUBLIC_CHRISTMAS_THEME_ENABLED=false
 * in the deployment environment and rebuild to restore the standard UI.
 */
export const CHRISTMAS_THEME_ENABLED = process.env.NEXT_PUBLIC_CHRISTMAS_THEME_ENABLED !== "false";
