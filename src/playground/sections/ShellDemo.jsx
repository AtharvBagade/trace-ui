import { useId, useState } from 'react';
import {
	BriefcaseIcon,
	Button,
	ClockIcon,
	FileIcon,
	HomeIcon,
	ReceiptIcon,
	Sidebar,
	SidebarGroup,
	SidebarItem,
	StarIcon,
	TopBar,
} from '../../components';

// No playground class gives a fixed-height bordered flex frame, so these few layout rules stay inline.
const frameStyle = {
	display: 'flex',
	height: 520,
	overflow: 'hidden',
	border: 'var(--bw) solid var(--edge)',
	borderRadius: 'var(--r-lg)',
};

const mainStyle = {
	display: 'flex',
	flexDirection: 'column',
	flex: 1,
	minWidth: 0,
};

const contentStyle = {
	padding: 24,
	overflowY: 'auto',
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
				header={<p className="playground__caption">trace-ui</p>}
				footer={<p className="playground__caption">Runs in your browser</p>}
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
				<div className="playground__stack" style={contentStyle}>
					<p>
						Pick an item in the sidebar to make it active. Below 768px the sidebar is a drawer:
						open it with the menu button, close it with Escape, the close button or the backdrop.
					</p>
				</div>
			</div>
		</div>
	);
}
