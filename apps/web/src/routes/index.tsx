import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div>
			<p>哈囉，世界！</p>
		</div>
	);
}
