import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type RouterValue = {
	path: string;
	navigate: (to: string) => void;
};

const RouterContext = createContext<RouterValue | null>(null);

function normalize(pathname: string) {
	if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1);
	return pathname || '/';
}

export function Router({ children }: { children: ReactNode }) {
	const [path, setPath] = useState(() => normalize(window.location.pathname));
	const [hash, setHash] = useState(() => window.location.hash);

	useEffect(() => {
		const onPop = () => {
			setPath(normalize(window.location.pathname));
			setHash(window.location.hash);
		};
		window.addEventListener('popstate', onPop);
		return () => window.removeEventListener('popstate', onPop);
	}, []);

	useEffect(() => {
		const title = path === '/work' ? 'Work · JC Kawin' : 'JC Kawin';
		document.title = title;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (hash) {
			document.getElementById(hash.slice(1))?.scrollIntoView({
				behavior: reduced ? 'auto' : 'smooth'
			});
			return;
		}
		window.scrollTo(0, 0);
	}, [path, hash]);

	const navigate = (to: string) => {
		const url = new URL(to, window.location.origin);
		const next = normalize(url.pathname);
		const nextHash = url.hash;
		if (next === window.location.pathname && nextHash === window.location.hash) {
			if (nextHash) {
				document.getElementById(nextHash.slice(1))?.scrollIntoView();
			}
			return;
		}
		window.history.pushState({}, '', `${next}${nextHash}`);
		setPath(next);
		setHash(nextHash);
	};

	return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
	const value = useContext(RouterContext);
	if (!value) throw new Error('useRouter must be used inside Router');
	return value;
}

export function Link({
	href,
	className,
	children,
	onClick,
	markCurrent = true
}: {
	href: string;
	className?: string;
	children: ReactNode;
	onClick?: () => void;
	markCurrent?: boolean;
}) {
	const { path, navigate } = useRouter();
	const url = new URL(href, window.location.origin);
	const current = normalize(url.pathname) === path;

	return (
		<a
			href={href}
			className={className}
			aria-current={markCurrent && current && !url.hash ? 'page' : undefined}
			onClick={(event) => {
				if (
					event.metaKey ||
					event.ctrlKey ||
					event.shiftKey ||
					event.altKey ||
					event.button !== 0
				) {
					return;
				}
				event.preventDefault();
				onClick?.();
				navigate(href);
			}}
		>
			{children}
		</a>
	);
}
