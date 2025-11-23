import { catchError, type Observable, retry, throwError } from "rxjs";

/**
 * Helper to add retry logic to an observable with exponential backoff
 */
export function withRetry<T>(
	observable: Observable<T>,
	maxRetries = 3,
	delay = 1000
): Observable<T> {
	return observable.pipe(
		retry({
			count: maxRetries,
			delay: (_error, retryCount) => {
				const delayMs = delay * 2 ** (retryCount - 1);
				return new Promise((resolve) => setTimeout(resolve, delayMs));
			},
		}),
		catchError((error) => {
			console.error("Failed after retries:", error);
			return throwError(() => error);
		})
	);
}
