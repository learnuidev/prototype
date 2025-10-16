import type { PrototypeAnalyticsEventTypes } from "../prototype-analytics.type";

export function logEvent(eventType: PrototypeAnalyticsEventTypes) {
	console.log(`Logged ${eventType} event`);
}
