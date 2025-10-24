import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  
  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,
  
  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: process.env.NODE_ENV === "development",
  
  // Capture unhandled promise rejections
  captureUnhandledRejections: true,
  
  // Add custom tags
  initialScope: {
    tags: {
      component: "kayeen-ecommerce-server",
    },
  },
  
  // Filter sensitive data
  beforeSend(event, hint) {
    // Remove sensitive data from events
    if (event.request?.data) {
      delete event.request.data;
    }
    
    // Filter out non-error events in development
    if (process.env.NODE_ENV === "development" && event.level !== "error") {
      return null;
    }
    
    return event;
  },
});
