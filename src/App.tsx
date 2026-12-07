import { Shell } from './components/Shell';
import { Link, Router, useRouter } from '#lib/router';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';

export default function App() {
	return (
		<Router>
			<Shell>
				<Routes />
			</Shell>
		</Router>
	);
}

function Routes() {
	const { path } = useRouter();
	if (path === '/') return <HomePage />;
	if (path === '/work') return <WorkPage />;
	return (
		<main className="mx-auto max-w-[1200px] px-6 py-16 lg:py-24">
			<h1 className="text-[32px] leading-10 font-medium tracking-[-0.8px] text-ink">
				Page not found
			</h1>
			<p className="mt-4 text-base text-body">That path is not on this site.</p>
			<Link
				href="/"
				className="mt-8 inline-flex min-h-11 items-center rounded-[3px] bg-ink px-4 py-2 text-sm leading-5 font-medium text-on-primary md:min-h-9"
			>
				Back home
			</Link>
		</main>
	);
}
