import { useEffect, useState } from "react";
import type { Observable } from "rxjs";

/**
 * React hook to subscribe to an RxJS Observable
 * Automatically unsubscribes on unmount
 */
export function useObservable<T>(observable: Observable<T>, initialValue: T): T {
	const [value, setValue] = useState<T>(initialValue);

	useEffect(() => {
		const subscription = observable.subscribe({
			next: setValue,
			error: (error) => {
				console.error("Observable error:", error);
			},
		});

		return () => {
			subscription.unsubscribe();
		};
	}, [observable]);

	return value;
}
