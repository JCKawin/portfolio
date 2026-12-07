import { hackathons, projects, type Entry } from '../data/work';

export function WorkPage() {
	return (
		<main>
			<section className="mx-auto max-w-[1200px] px-6 py-16 lg:py-24">
				<p className="font-mono text-[13px] leading-[18px] text-mute">Public record</p>
				<h1 className="mt-4 text-[40px] leading-[44px] font-normal tracking-[-1px] text-ink md:text-[48px] md:leading-[52.8px] md:tracking-[-1.2px]">
					Work
				</h1>
				<p className="mt-4 max-w-[40rem] text-lg leading-7 text-body-strong">
					Projects and hackathon builds from the public GitHub record. Awards stay blank until a
					result is published.
				</p>
				<ul className="mt-8 flex flex-wrap gap-2">
					<Jump href="#awards" label="Awards" />
					<Jump href="#hackathons" label="Hackathons" />
					<Jump href="#projects" label="Projects" />
				</ul>
			</section>

			<section id="awards" className="mx-auto max-w-[1200px] scroll-mt-20 px-6 pb-16 lg:pb-24">
				<h2 className="text-[32px] leading-10 font-medium tracking-[-0.8px] text-ink">Awards</h2>
				<div className="mt-6 rounded-[4px] border border-hairline bg-canvas-soft p-6">
					<p className="text-base text-ink">No public award is listed here.</p>
					<p className="mt-2 max-w-[46rem] text-sm leading-5 text-body">
						Hackathon rows below are the builds, not prize results.
					</p>
				</div>
			</section>

			<section id="hackathons" className="mx-auto max-w-[1200px] scroll-mt-20 px-6 pb-16 lg:pb-24">
				<h2 className="text-[32px] leading-10 font-medium tracking-[-0.8px] text-ink">
					Hackathons
				</h2>
				<EntryList items={hackathons} />
			</section>

			<section id="projects" className="mx-auto max-w-[1200px] scroll-mt-20 px-6 pb-16 lg:pb-24">
				<h2 className="text-[32px] leading-10 font-medium tracking-[-0.8px] text-ink">Projects</h2>
				<EntryList items={projects} />
			</section>
		</main>
	);
}

function Jump({ href, label }: { href: string; label: string }) {
	return (
		<li>
			<a
				href={href}
				className="inline-flex min-h-11 items-center rounded-[3px] px-2.5 text-sm font-medium text-ink hover:bg-canvas-soft md:min-h-9"
			>
				{label}
			</a>
		</li>
	);
}

function EntryList({ items }: { items: Entry[] }) {
	return (
		<ul className="mt-6 border-t border-hairline">
			{items.map((item) => (
				<li key={item.href} className="border-b border-hairline">
					<a href={item.href} className="block py-4">
						<span className="flex items-baseline justify-between gap-4">
							<span className="text-base font-medium text-ink">{item.title}</span>
							<span className="shrink-0 font-mono text-[13px] leading-[18px] text-mute">
								{item.language}
							</span>
						</span>
						<span className="mt-2 block max-w-[46rem] text-base text-body">{item.summary}</span>
						{item.meta ? <span className="mt-2 block text-sm text-mute">{item.meta}</span> : null}
					</a>
				</li>
			))}
		</ul>
	);
}
