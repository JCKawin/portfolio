import { useState, type ReactNode } from 'react';
import { Link, useRouter } from '#lib/router';

const links = [
	{ href: '/', label: 'Home' },
	{ href: '/work', label: 'Work' }
];

const socials = [
	{ href: 'https://github.com/JCKawin', label: 'GitHub' },
	{ href: 'https://instagram.com/jckawin', label: 'Instagram' },
	{ href: 'https://linkedin.com/in/jc-kawin', label: 'LinkedIn' },
	{ href: 'https://pinterest.com/jckawin', label: 'Pinterest' },
	{ href: 'https://www.facebook.com/kawin.jagadeeswaran.5/', label: 'Facebook' },
	{ href: 'mailto:jckawin2007@gmail.com', label: 'Email' },
	{ href: 'https://discord.com/users/jckawin2007_07857', label: 'Discord' }
];

export function Shell({ children }: { children: ReactNode }) {
	const { path } = useRouter();
	const [open, setOpen] = useState(false);

	const close = () => setOpen(false);

	return (
		<div className="flex min-h-dvh flex-col bg-canvas text-body">
			<header className="sticky top-0 z-20 border-b border-hairline bg-canvas">
				<nav
					className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-2.5"
					aria-label="Primary"
				>
					<Link
						href="/"
						onClick={close}
						markCurrent={false}
						className="text-sm leading-5 font-medium text-ink"
					>
						/.jckawin
					</Link>
					<div className="hidden items-center gap-1 md:flex">
						{links.map((item) => (
							<NavLink key={item.href} href={item.href} current={path === item.href} />
						))}
						<a
							href="https://github.com/JCKawin"
							className="rounded-[3px] px-2.5 py-1 text-sm leading-5 font-medium text-ink"
						>
							GitHub
						</a>
					</div>
					<button
						type="button"
						className="inline-flex size-11 items-center justify-center rounded-[3px] text-ink md:hidden"
						aria-expanded={open}
						aria-controls="mobile-nav"
						onClick={() => setOpen((value) => !value)}
					>
						<span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
						<MenuIcon open={open} />
					</button>
				</nav>
				{open ? (
					<div id="mobile-nav" className="border-t border-hairline px-3 py-2 md:hidden">
						<div className="mx-auto flex max-w-[1200px] flex-col">
							{links.map((item) => (
								<Link
									key={item.href}
									href={item.href}
									onClick={close}
									className={`flex min-h-11 items-center rounded-[3px] px-2.5 text-sm font-medium text-ink ${
										path === item.href ? 'underline decoration-ink underline-offset-4' : ''
									}`}
								>
									{item.label}
								</Link>
							))}
							<a
								href="https://github.com/JCKawin"
								className="flex min-h-11 items-center rounded-[3px] px-2.5 text-sm font-medium text-ink"
							>
								GitHub
							</a>
						</div>
					</div>
				) : null}
			</header>
			<div className="flex-1">{children}</div>
			<footer className="border-t border-hairline px-6 py-12">
				<div className="mx-auto flex max-w-[1200px] flex-col gap-6 md:flex-row md:justify-between">
					<div>
						<p className="text-sm font-medium text-ink">JC Kawin</p>
						<p className="mt-1 text-sm text-body">3D artist · Inizh · India</p>
					</div>
					<ul className="flex flex-wrap gap-x-4 gap-y-2">
						{socials.map((item) => (
							<li key={item.label}>
								<a href={item.href} className="text-sm text-body hover:text-ink">
									{item.label}
								</a>
							</li>
						))}
					</ul>
				</div>
			</footer>
		</div>
	);
}

function NavLink({ href, current }: { href: string; current: boolean }) {
	const label = href === '/' ? 'Home' : 'Work';
	return (
		<Link
			href={href}
			className={`rounded-[3px] px-2.5 py-1 text-sm leading-5 font-medium ${
				current ? 'text-ink underline decoration-ink underline-offset-4' : 'text-ink'
			}`}
		>
			{label}
		</Link>
	);
}

function MenuIcon({ open }: { open: boolean }) {
	return (
		<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
			{open ? (
				<path d="M4 4l10 10M14 4L4 14" fill="none" stroke="currentColor" strokeWidth="1.5" />
			) : (
				<path d="M2 5h14M2 9h14M2 13h14" fill="none" stroke="currentColor" strokeWidth="1.5" />
			)}
		</svg>
	);
}
