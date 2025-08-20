import { vars } from "nativewind";

export const themes = {
    light: vars({
        "--color-primary": "#1B5FFE",      
        "--color-secondary": "#6B7280",   
        "--color-accent": "#10B981",      
        "--color-background": "#FFFFFF",  
        "--color-surface": "#F9FAFB",     
        "--color-text-primary": "#111827",  
        "--color-text-secondary": "#6B7280", 
        "--color-border": "#E5E7EB",      
    }),
    dark: vars({
        "--color-primary": "#1B5FFE",     
        "--color-secondary": "#9CA3AF",   
        "--color-accent": "#34D399",      
        "--color-background": "#111827",  
        "--color-surface": "#1F2937",     
        "--color-text-primary": "#F3F4F6", 
        "--color-text-secondary": "#9CA3AF", 
        "--color-border": "#4B5563",      
    }),
}; 