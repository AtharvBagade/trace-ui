import { Sidebar, SidebarGroup, SidebarItem, TopBar } from '../../components';

export default function ShellDemo() {
  return (
    <>
      <TopBar breadcrumb="Top bar" />
      <Sidebar>
        <SidebarGroup label="Group">
          <SidebarItem label="Item" active />
        </SidebarGroup>
      </Sidebar>
    </>
  );
}
