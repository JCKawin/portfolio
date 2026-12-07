export type Entry = {
	title: string;
	href: string;
	language: string;
	summary: string;
	meta?: string;
};

export const hackathons: Entry[] = [
	{
		title: 'Mediculture',
		href: 'https://github.com/JCKawin/Mediculture',
		language: 'Dart',
		summary:
			'Smart India Hackathon project for team Mediculture (VIT-708), problem statement 25114. The README describes a medicine-delivery idea with drones, routing, and doctor consultations, and says the build is still changing.',
		meta: 'Smart India Hackathon · SIH25114'
	},
	{
		title: 'Lapick',
		href: 'https://github.com/JCKawin/Lapick',
		language: 'JavaScript',
		summary:
			'Laptop picker from a hackathon with Gunit, Aadi, JC Kawin, and Keerthik Ram. The site asks what you play or work on, then asks Groq for a CPU, memory, storage, GPU, and a price range.',
		meta: 'Hackathon build · event name not published'
	},
	{
		title: 'Microplastic detector',
		href: 'https://github.com/JCKawin/Microplasatic_detector',
		language: 'TypeScript',
		summary:
			'Deprecated hackathon project. A Next.js page counts particles in a water-sample photo. A separate Flask app runs an Ultralytics model, and the page does not call that server.',
		meta: 'GPL-3.0 · marked deprecated'
	}
];

export const projects: Entry[] = [
	{
		title: 'Open-PhysX',
		href: 'https://github.com/JCKawin/Open-PhysX',
		language: 'C++',
		summary:
			'Physics workstation and simulator built on the Blender source tree. The application name, window title, and config directory are Open-PhysX. It is not NVIDIA PhysX.',
		meta: 'GPL-3.0'
	},
	{
		title: 'Fire Machine',
		href: 'https://github.com/JCKawin/fire-machine',
		language: 'Python',
		summary:
			'IoT fire-safety stack. Sensors feed a Rust ingestion service and InfluxDB. FastAPI serves a fire-risk model, and a React dashboard sits next to Grafana.',
		meta: 'Docker Compose'
	},
	{
		title: 'LeafSense',
		href: 'https://github.com/JCKawin/LeafSense',
		language: 'Python',
		summary:
			'Desktop window that classifies a leaf photo and shows a treatment note. The model covers tomato, potato, and bell pepper, healthy and diseased. Built with Guru Kamalesh, Adithiaya, and Raghav.',
		meta: 'GPL-3.0'
	},
	{
		title: 'Quantum well simulator',
		href: 'https://github.com/JCKawin/Quantum_well_simulator',
		language: 'Python',
		summary:
			'Terminal dashboard for a quantum well. It draws the potential and the time-dependent probability density for infinite, finite, and harmonic wells.',
		meta: 'Pinned on GitHub'
	},
	{
		title: 'Klug',
		href: 'https://github.com/JCKawin/klug-cc',
		language: 'Svelte',
		summary:
			'Local-first study desk for college, built with Tauri, SvelteKit, and SQLite. Settings can pull courses, a timetable, attendance, and marks from the AmazeCC API.',
		meta: 'GPL-3.0'
	},
	{
		title: 'Sensor BiLSTM trainer',
		href: 'https://github.com/JCKawin/BiLSTM-Model',
		language: 'Python',
		summary:
			'Desktop app that trains a bidirectional LSTM on multi-sensor time series. It can watch a live stream, record or load CSV, train, and predict.',
		meta: 'MIT'
	},
	{
		title: 'VITC Smart City',
		href: 'https://github.com/JCKawin/VITC_Smart_City',
		language: 'Unreal Engine',
		summary: 'Smart-city project developed with Unreal Engine 5.7.',
		meta: 'README is the engine line only'
	},
	{
		title: 'Space Shooter',
		href: 'https://github.com/Inizh/Space_Shooter',
		language: 'Python',
		summary:
			'2D game about shooting rocks from a ship. Made with Inizh and Paperbucket by JC Kawin, Joseph Daniel, and Jai Suriyaa.',
		meta: 'Inizh'
	},
	{
		title: 'OpenGL',
		href: 'https://github.com/JCKawin/OpenGL',
		language: 'Python',
		summary: 'Public notes on getting started with OpenGL.',
		meta: 'README is the title only'
	},
	{
		title: 'gravity_simulator',
		href: 'https://github.com/JCKawin/gravity_simulator',
		language: 'C++',
		summary: 'Public C++ repository. No description or README is published.',
		meta: 'Updated August 2026'
	}
];
