import { useEffect, useId, useState } from 'react';
import { Badge, Hero, SectionHeader, Sidebar, SidebarGroup, SidebarItem, Switch, TopBar } from './components';
import ButtonDemo from './playground/sections/ButtonDemo';
import CardDemo from './playground/sections/CardDemo';
import LabelDemo from './playground/sections/LabelDemo';
import KbdDemo from './playground/sections/KbdDemo';
import BadgeDemo from './playground/sections/BadgeDemo';
import ChipDemo from './playground/sections/ChipDemo';
import IconTileDemo from './playground/sections/IconTileDemo';
import InputDemo from './playground/sections/InputDemo';
import SelectDemo from './playground/sections/SelectDemo';
import SwitchDemo from './playground/sections/SwitchDemo';
import SegmentedDemo from './playground/sections/SegmentedDemo';
import AccordionDemo from './playground/sections/AccordionDemo';
import ConfigFormDemo from './playground/sections/ConfigFormDemo';
import ShellDemo from './playground/sections/ShellDemo';
import HeroDemo from './playground/sections/HeroDemo';
import './playground/playground.css';

function Section({ id, title, children }) {
	return (
		<section id={id} className="playground__section" aria-labelledby={`${id}-title`}>
			<SectionHeader id={`${id}-title`} title={title} />
			{children}
		</section>
	);
}

function App() {
	const sidebarId = useId();
	const [menuOpen, setMenuOpen] = useState(false);
	// index.html sets .dark before first paint from prefers-color-scheme; start from that.
	// The choice is deliberately not stored, so each visit follows the system setting again.
	const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

	// The browser jumps to the URL hash before React has rendered the sections, so a shared link like /#select
	// would otherwise open at the top.
	useEffect(() => {
		const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
		if (target) {
			target.scrollIntoView();
		}
	}, []);

	function changeTheme(next) {
		document.documentElement.classList.toggle('dark', next);
		setDark(next);
	}

	function closeMenu() {
		setMenuOpen(false);
	}

	return (
		<div className="tu-root playground">
			<a className="tu-skip-link" href="#content">Skip to content</a>

			<Sidebar
				id={sidebarId}
				label="Components"
				open={menuOpen}
				onClose={closeMenu}
				header={<span className="playground__brand">trace-ui</span>}
			>
				<SidebarGroup label="Basics">
					<SidebarItem href="#button" label="Button" onClick={closeMenu} />
					<SidebarItem href="#card" label="Card" onClick={closeMenu} />
					<SidebarItem href="#label" label="Label" onClick={closeMenu} />
					<SidebarItem href="#kbd" label="Kbd" onClick={closeMenu} />
					<SidebarItem href="#badge" label="Badge" onClick={closeMenu} />
					<SidebarItem href="#chip" label="Chip" onClick={closeMenu} />
					<SidebarItem href="#icon-tile" label="Icon tile" onClick={closeMenu} />
				</SidebarGroup>
				<SidebarGroup label="Forms">
					<SidebarItem href="#input" label="Input and textarea" onClick={closeMenu} />
					<SidebarItem href="#select" label="Select" onClick={closeMenu} />
					<SidebarItem href="#switch" label="Switch" onClick={closeMenu} />
					<SidebarItem href="#segmented" label="Segmented" onClick={closeMenu} />
					<SidebarItem href="#config-form" label="Config form" onClick={closeMenu} />
				</SidebarGroup>
				<SidebarGroup label="Layout and navigation">
					<SidebarItem href="#accordion" label="Accordion" onClick={closeMenu} />
					<SidebarItem href="#shell" label="Sidebar and top bar" onClick={closeMenu} />
					<SidebarItem href="#hero" label="Hero and section header" onClick={closeMenu} />
				</SidebarGroup>
			</Sidebar>

			<div className="playground__column">
				<TopBar
					breadcrumb="Components"
					onMenuClick={() => setMenuOpen(!menuOpen)}
					menuOpen={menuOpen}
					menuControls={sidebarId}
					actions={<Switch label="Dark theme" checked={dark} onChange={changeTheme} />}
				/>

				<main id="content" className="playground__main" tabIndex={-1}>
					<Hero
						className="playground__hero"
						title="trace-ui"
						lead="Warm, minimal React components, styled with plain CSS and design tokens."
					>
						<Badge tone="neutral">No dependencies</Badge>
						<Badge tone="pastel" color="lavender">Light and dark</Badge>
						<Badge tone="status" status="success">Plain CSS</Badge>
					</Hero>

					<Section id="button" title="Button"><ButtonDemo /></Section>
					<Section id="card" title="Card"><CardDemo /></Section>
					<Section id="label" title="Label"><LabelDemo /></Section>
					<Section id="kbd" title="Kbd"><KbdDemo /></Section>
					<Section id="badge" title="Badge"><BadgeDemo /></Section>
					<Section id="chip" title="Chip"><ChipDemo /></Section>
					<Section id="icon-tile" title="Icon tile"><IconTileDemo /></Section>
					<Section id="input" title="Input and textarea"><InputDemo /></Section>
					<Section id="select" title="Select"><SelectDemo /></Section>
					<Section id="switch" title="Switch"><SwitchDemo /></Section>
					<Section id="segmented" title="Segmented"><SegmentedDemo /></Section>
					<Section id="config-form" title="Config form"><ConfigFormDemo /></Section>
					<Section id="accordion" title="Accordion"><AccordionDemo /></Section>
					<Section id="shell" title="Sidebar and top bar"><ShellDemo /></Section>
					<Section id="hero" title="Hero and section header"><HeroDemo /></Section>
				</main>
			</div>
		</div>
	);
}

export default App;
