import { fromEvent, type Subscription, scan, throttleTime } from "rxjs";
import { logEvent } from "../utils/log-event";

let clickSubscription: Subscription | undefined;

export function clickSubscriptionRegister() {
	// Only subscribe once
	if (clickSubscription) return;

	clickSubscription = fromEvent(window, "click")
		.pipe(
			throttleTime(1000),
			scan((count) => count + 1, 0),
		)
		.subscribe((count) => {
			logEvent("click");
			console.log(`Clicked ${count} times`);
		});
}
