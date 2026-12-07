import profile from '#lib/assets/profile.jpg';
import { Link } from '#lib/router';
import { hackathons, projects } from '../data/work';

const index = [
	{
		href: '/work#awards',
		title: 'Awards',
		detail: 'None listed publicly'
	},
	{
		href: '/work#hackathons',
		title: 'Hackathons',
		detail: `${hackathons.length} builds`
	},
	{
		href: '/work#projects',
		title: 'Projects',
		detail: `${projects.length} repositories`
	}
];

export function HomePage() {
	return (
		<main>
			<section className="mx-auto grid max-w-[1200px] items-end gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
				<div>
					<p className="font-mono text-[13px] leading-[18px] text-mute">
						3D artist · Inizh · India
					</p>
					<h1 className="mt-4 text-[40px] leading-[44px] font-normal tracking-[-1px] text-ink md:text-[64px] md:leading-[70.4px] md:tracking-[-1.6px]">
						JC Kawin
					</h1>
					<p className="mt-4 font-serif text-[32px] leading-[36px] font-normal tracking-[-0.4px] text-ink italic md:text-[48px] md:leading-[52px] md:tracking-[-0.5px]">
						I use Arch, by the way.
					</p>
					<p className="mt-6 max-w-[40rem] text-lg leading-7 text-body-strong">
						I make images and the tools around them, from the inizh raytracer to Open-PhysX.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<Link
							href="/work"
							className="inline-flex min-h-11 items-center rounded-[3px] bg-ink px-4 py-2 text-sm leading-5 font-medium text-on-primary md:min-h-9"
						>
							See the work
						</Link>
						<a
							href="https://github.com/JCKawin"
							className="inline-flex min-h-11 items-center rounded-[3px] px-4 py-2 text-sm leading-5 font-medium text-ink hover:bg-canvas-soft md:min-h-9"
						>
							GitHub
						</a>
					</div>
				</div>
				<aside className="rounded-[4px] border border-hairline bg-canvas-soft p-6">
					<img
						src={profile}
						alt="Logo for /.jckawin, 3D artist"
						width={460}
						height={460}
						className="aspect-square w-full max-w-[280px] rounded-[4px] object-cover"
					/>
					<pre className="mt-6 font-mono text-[13px] leading-[18px] whitespace-pre-wrap text-body">
						{`name     JC Kawin
role     3D artist
place    Inizh, India
system   Arch

work
  Open-PhysX
  LeafSense
  Fire Machine`}
					</pre>
				</aside>
			</section>
			<section className="mx-auto max-w-[1200px] px-6 pb-16 lg:pb-24">
				<h2 className="text-2xl leading-8 font-medium tracking-[-0.4px] text-ink">On the record</h2>
				<ul className="mt-6 border-t border-hairline">
					{index.map((item) => (
						<li key={item.href} className="border-b border-hairline">
							<Link
								href={item.href}
								className="flex min-h-16 items-center justify-between gap-4 py-4"
							>
								<span className="text-base font-medium text-ink">{item.title}</span>
								<span className="text-base text-body">{item.detail}</span>
							</Link>
						</li>
					))}
				</ul>
			</section>
		</main>
	);
}
