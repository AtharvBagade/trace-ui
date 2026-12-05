import { Sidebar, SidebarGroup, SidebarItem, TopBar } from '../../components';

export const order = 150;
export const title = 'Sidebar and top bar';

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
