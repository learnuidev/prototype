import { createFileRoute } from "@tanstack/react-router";
import { prototypeAnalytics } from "@/lib/prototype-analytics/prototype-analytics";

export const Route = createFileRoute("/")({
	component: App,
});

function App() {
	prototypeAnalytics();
	return (
		<div>
			<h1>Prototype</h1>
		</div>
	);
}
