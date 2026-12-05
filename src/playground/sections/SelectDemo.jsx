import { Select } from '../../components';

export const order = 90;
export const title = 'Select';

export default function SelectDemo() {
  return (
    <Select label="Select" options={['One', 'Two']} />
  );
}
