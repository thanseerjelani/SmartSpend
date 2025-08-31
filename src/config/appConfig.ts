// src/config/appConfig.ts
import type { AppSettings } from '@/types/common';

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  currency: 'USD',
  dateFormat: 'MM/dd/yyyy',
  firstDayOfWeek: 0, // Sunday
};

export const CHART_CONFIG = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
    },
    tooltip: {
      enabled: true,
      mode: 'index' as const,
      intersect: false,
    },
  },
  scales: {
    x: {
      display: true,
      grid: {
        display: false,
      },
    },
    y: {
      display: true,
      beginAtZero: true,
      grid: {
        color: 'rgba(0, 0, 0, 0.1)',
      },
    },
  },
} as const;

export const ANIMATION_CONFIG = {
  duration: 0.3,
  ease: 'easeInOut',
  stiffness: 300,
  damping: 30,
} as const;
