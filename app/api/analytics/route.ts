import { NextRequest, NextResponse } from 'next/server';

interface AnalyticsEvent {
  event: string;
  category: string;
  label?: string;
  value?: number;
  timestamp: number;
}

interface AnalyticsPayload {
  events: AnalyticsEvent[];
}

export async function POST(request: NextRequest) {
  try {
    const body: AnalyticsPayload = await request.json();

    if (!body.events || !Array.isArray(body.events)) {
      return NextResponse.json(
        { error: 'Invalid payload' },
        { status: 400 }
      );
    }

    // Get user metadata
    const userAgent = request.headers.get('user-agent') || 'unknown';
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';
    const referer = request.headers.get('referer') || 'direct';

    // Process each event
    for (const event of body.events) {
      // Log to console (in production, send to analytics service)
      console.log('📊 Analytics Event:', {
        ...event,
        userAgent,
        ip,
        referer,
        timestamp: new Date(event.timestamp).toISOString(),
      });

      // Here you would typically:
      // 1. Send to analytics service (Google Analytics, Mixpanel, PostHog, etc.)
      // 2. Store in database for custom analytics
      // 3. Send to data warehouse
      // 4. Trigger alerts based on certain events

      // Example: Send to custom analytics endpoint
      /*
      await fetch(process.env.ANALYTICS_ENDPOINT!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: event.event,
          category: event.category,
          label: event.label,
          value: event.value,
          timestamp: event.timestamp,
          metadata: {
            userAgent,
            ip,
            referer,
          },
        }),
      });
      */
    }

    return NextResponse.json(
      { success: true, processed: body.events.length },
      { status: 200 }
    );

  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json(
      { error: 'Failed to process analytics' },
      { status: 500 }
    );
  }
}
