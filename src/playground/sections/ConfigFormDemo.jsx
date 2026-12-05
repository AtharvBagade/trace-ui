import { ConfigForm } from '../../components';

export const order = 140;
export const title = 'Config form';

export default function ConfigFormDemo() {
  return (
    <ConfigForm fields={[{ name: 'name', type: 'text', label: 'Name' }]} />
  );
}
