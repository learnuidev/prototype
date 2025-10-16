import { fromEvent, type Subscription, scan, throttleTime } from "rxjs";

function logEvent(eventType: "click" | "pageview") {
	console.log(`Logged ${eventType} event`);
}

let clickSubscription: Subscription | undefined;
let pageSubscription: Subscription | undefined;

export const prototypeAnalytics = () => {
	// Only subscribe once
	if (clickSubscription || pageSubscription) return;

	clickSubscription = fromEvent(document, "click")
		.pipe(
			throttleTime(1000),
			scan((count) => count + 1, 0),
		)
		.subscribe((count) => {
			logEvent("click");
			console.log(`Clicked ${count} times`);
		});

	pageSubscription = fromEvent(window, "popstate")
		.pipe(scan((count) => count + 1, 0))
		.subscribe((count) => {
			logEvent("pageview");
			console.log(`Page changed ${count} times`);
		});
};
