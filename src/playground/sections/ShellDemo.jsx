import { useId, useState } from 'react';
import { Button, Sidebar, SidebarGroup, SidebarItem, TopBar } from '../../components';
import { BriefcaseIcon, ClockIcon, FileIcon, HomeIcon, ReceiptIcon, StarIcon } from '../../icons';

// The playground has no CSS of its own for this section, so the frame is inline.
const frameStyle = {
	display: 'flex',
	height: 520,
	overflow: 'hidden',
	border: 'var(--bw) solid var(--edge)',
	borderRadius: 'var(--r-lg)',
	background: 'var(--paper)',
	boxShadow: 'var(--sh)',
};

const mainStyle = {
	display: 'flex',
	flexDirection: 'column',
	flex: 1,
	minWidth: 0,
};

const contentStyle = {
	flex: 1,
	padding: 24,
	overflowY: 'auto',
	color: 'var(--ink-2)',
};

const brandStyle = {
	paddingInline: 8,
	fontSize: 17,
	fontWeight: 650,
	letterSpacing: '-0.02em',
};

const footerStyle = {
	paddingInline: 8,
	color: 'var(--ink-3)',
	fontSize: 12.5,
	fontWeight: 600,
};

const labels = {
	home: 'Home',
	recent: 'Recent',
	starred: 'Starred',
	files: 'Files',
	receipts: 'Receipts',
	contracts: 'Contracts',
};

export default function ShellDemo() {
	const sidebarId = useId();
	const [active, setActive] = useState('home');
	const [open, setOpen] = useState(false);

	function select(id) {
		return (event) => {
			event.preventDefault();
			setActive(id);
			setOpen(false);
		};
	}

	return (
		<div style={frameStyle}>
			<Sidebar
				id={sidebarId}
				open={open}
				onClose={() => setOpen(false)}
				header={<div style={brandStyle}>trace-ui</div>}
				footer={<div style={footerStyle}>Runs in your browser</div>}
			>
				<SidebarGroup label="Workspace">
					<SidebarItem
						href="#shell"
						icon={<HomeIcon />}
						label="Home"
						active={active === 'home'}
						onClick={select('home')}
					>
						<a href="#shell" aria-current="location">Overview</a>
						<a href="#shell">Activity</a>
					</SidebarItem>
					<SidebarItem
						href="#shell"
						icon={<ClockIcon />}
						label="Recent"
						count={12}
						active={active === 'recent'}
						onClick={select('recent')}
					/>
					<SidebarItem
						href="#shell"
						icon={<StarIcon />}
						label="Starred"
						count={3}
						active={active === 'starred'}
						onClick={select('starred')}
					/>
				</SidebarGroup>
				<SidebarGroup label="Documents">
					<SidebarItem
						href="#shell"
						icon={<FileIcon />}
						tile="coral"
						label="Files"
						count={248}
						active={active === 'files'}
						onClick={select('files')}
					/>
					<SidebarItem
						href="#shell"
						icon={<ReceiptIcon />}
						tile="mint"
						label="Receipts"
						count={37}
						active={active === 'receipts'}
						onClick={select('receipts')}
					/>
					<SidebarItem
						href="#shell"
						icon={<BriefcaseIcon />}
						tile="lavender"
						label="Contracts"
						active={active === 'contracts'}
						onClick={select('contracts')}
					/>
				</SidebarGroup>
				<SidebarGroup label="Archive">
					<SidebarItem icon={<FileIcon />} label="Old projects" count={0} disabled />
				</SidebarGroup>
			</Sidebar>

			<div style={mainStyle}>
				<TopBar
					back={{ href: '#shell', label: 'Back' }}
					breadcrumb={`Workspace / ${labels[active]}`}
					onMenuClick={() => setOpen(!open)}
					menuOpen={open}
					menuControls={sidebarId}
					actions={<Button size="sm">Share</Button>}
				/>
				<div style={contentStyle}>
					<p>
						Pick an item in the sidebar to make it active. Below 768px the sidebar is a drawer:
						open it with Menu, close it with Escape, the close button or the backdrop.
					</p>
				</div>
			</div>
		</div>
	);
}
