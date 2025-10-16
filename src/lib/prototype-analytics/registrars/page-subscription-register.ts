import { fromEvent, merge, type Subscription, scan, throttleTime } from "rxjs";
import { logEvent } from "../utils/log-event";

let pageSubscription: Subscription | undefined;

export function pageSubscriptionRegister() {
	if (pageSubscription) return; // Only subscribe once

	// Intercept programmatic URL changes
	const originalPushState = history.pushState;
	const originalReplaceState = history.replaceState;

	function dispatchUrlChangeEvent() {
		window.dispatchEvent(new Event("urlchange"));
	}

	history.pushState = function (...args) {
		originalPushState.apply(this, args);
		dispatchUrlChangeEvent();
	};

	history.replaceState = function (...args) {
		originalReplaceState.apply(this, args);
		dispatchUrlChangeEvent();
	};

	// Combine popstate, hashchange, and custom urlchange events
	const urlChange$ = merge(
		fromEvent(window, "popstate"),
		fromEvent(window, "hashchange"),
		fromEvent(window, "urlchange"),
	).pipe(
		throttleTime(300), // Prevent rapid triggers
		scan((count) => count + 1, 0),
	);

	// Subscription: Fires on any URL change
	pageSubscription = urlChange$.subscribe((count) => {
		logEvent("pageview");
		console.log(`Page changed ${count} times: ${window.location.href}`);
	});

	// Emit once on initial load
	logEvent("pageview");
	console.log("Initial pageview logged:", window.location.href);
}

// Optional cleanup
export function pageSubscriptionUnregister() {
	pageSubscription?.unsubscribe();
	pageSubscription = undefined;
}
