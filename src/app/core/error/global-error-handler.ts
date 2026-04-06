import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    console.error('[NeighbourhoodLink] Unhandled error:', error);
    // TODO Phase 2: forward to Sentry or a remote error-tracking service
  }
}
