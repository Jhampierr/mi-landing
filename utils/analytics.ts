// Simple analytics utility for tracking technical events
// No marketing tracking, just user interactions and performance metrics

interface AnalyticsEvent {
  event: string;
  category: string;
  label?: string;
  value?: number;
  timestamp: number;
}

class Analytics {
  private events: AnalyticsEvent[] = [];
  private endpoint = '/api/analytics';

  trackEvent(event: string, category: string, label?: string, value?: number) {
    const analyticsEvent: AnalyticsEvent = {
      event,
      category,
      label,
      value,
      timestamp: Date.now(),
    };

    this.events.push(analyticsEvent);

    // Send to API (batched to avoid too many requests)
    if (this.events.length >= 5) {
      this.flush();
    }

    // Log in development
    if (process.env.NODE_ENV === 'development') {
      console.log('📊 Analytics Event:', analyticsEvent);
    }
  }

  trackPerformance(metric: string, value: number) {
    this.trackEvent(metric, 'performance', undefined, value);
  }

  trackInteraction(action: string, element: string) {
    this.trackEvent(action, 'interaction', element);
  }

  trackNavigation(from: string, to: string) {
    this.trackEvent('navigation', 'route_change', `${from} -> ${to}`);
  }

  private async flush() {
    if (this.events.length === 0) return;

    const eventsToSend = [...this.events];
    this.events = [];

    try {
      await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ events: eventsToSend }),
      });
    } catch (error) {
      console.error('Failed to send analytics:', error);
      // Re-add events if failed
      this.events.unshift(...eventsToSend);
    }
  }

  // Call this on page unload
  async flushBeforeUnload() {
    await this.flush();
  }
}

export const analytics = new Analytics();

// Track Core Web Vitals
export function initWebVitals() {
  if (typeof window === 'undefined') return;

  // Track page load time
  window.addEventListener('load', () => {
    const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (perfData) {
      analytics.trackPerformance('page_load_time', perfData.loadEventEnd - perfData.fetchStart);
      analytics.trackPerformance('dom_content_loaded', perfData.domContentLoadedEventEnd - perfData.fetchStart);
    }
  });

  // Flush analytics before page unload
  window.addEventListener('beforeunload', () => {
    analytics.flushBeforeUnload();
  });
}
