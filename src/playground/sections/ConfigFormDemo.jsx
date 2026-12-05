import { ConfigForm } from '../../components';

export default function ConfigFormDemo() {
  return (
    <ConfigForm fields={[{ name: 'name', type: 'text', label: 'Name' }]} />
  );
}
