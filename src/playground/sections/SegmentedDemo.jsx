import { Segmented } from '../../components';

export const order = 120;
export const title = 'Segmented';

export default function SegmentedDemo() {
  return (
    <Segmented label="Segmented" options={['One', 'Two']} />
  );
}
