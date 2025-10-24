import * as Sentry from "@sentry/nextjs";

export enum LogLevel {
  DEBUG = "debug",
  INFO = "info",
  WARN = "warn",
  ERROR = "error",
}

export interface LogContext {
  userId?: string;
  orderId?: string;
  productId?: string;
  action?: string;
  metadata?: Record<string, any>;
}

class Logger {
  private log(level: LogLevel, message: string, context?: LogContext) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
      ...context,
    };

    // Console logging in development
    if (process.env.NODE_ENV === "development") {
      console.log(JSON.stringify(logEntry, null, 2));
    }

    // Send to Sentry for errors and warnings
    if (level === LogLevel.ERROR) {
      Sentry.captureException(new Error(message), {
        tags: {
          component: "logger",
          level,
        },
        extra: context,
      });
    } else if (level === LogLevel.WARN) {
      Sentry.captureMessage(message, {
        level: "warning",
        tags: {
          component: "logger",
          level,
        },
        extra: context,
      });
    }
  }

  debug(message: string, context?: LogContext) {
    this.log(LogLevel.DEBUG, message, context);
  }

  info(message: string, context?: LogContext) {
    this.log(LogLevel.INFO, message, context);
  }

  warn(message: string, context?: LogContext) {
    this.log(LogLevel.WARN, message, context);
  }

  error(message: string, context?: LogContext) {
    this.log(LogLevel.ERROR, message, context);
  }

  // Specific logging methods for e-commerce events
  orderCreated(orderId: string, customerId: string, totalAmount: number) {
    this.info("Order created", {
      orderId,
      userId: customerId,
      action: "order_created",
      metadata: { totalAmount },
    });
  }

  orderStatusChanged(orderId: string, oldStatus: string, newStatus: string) {
    this.info("Order status changed", {
      orderId,
      action: "order_status_changed",
      metadata: { oldStatus, newStatus },
    });
  }

  paymentProcessed(orderId: string, amount: number, method: string) {
    this.info("Payment processed", {
      orderId,
      action: "payment_processed",
      metadata: { amount, method },
    });
  }

  stockUpdated(productId: string, oldStock: number, newStock: number) {
    this.info("Stock updated", {
      productId,
      action: "stock_updated",
      metadata: { oldStock, newStock },
    });
  }

  userAction(userId: string, action: string, metadata?: Record<string, any>) {
    this.info("User action", {
      userId,
      action,
      metadata,
    });
  }

  apiError(endpoint: string, error: Error, context?: LogContext) {
    this.error(`API Error in ${endpoint}: ${error.message}`, {
      action: "api_error",
      metadata: { endpoint, error: error.message, stack: error.stack },
      ...context,
    });
  }

  securityEvent(event: string, ip: string, userAgent: string, metadata?: Record<string, any>) {
    this.warn(`Security event: ${event}`, {
      action: "security_event",
      metadata: { event, ip, userAgent, ...metadata },
    });
  }
}

export const logger = new Logger();
