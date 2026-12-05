import { Accordion } from '../../components';

export const order = 130;
export const title = 'Accordion';

export default function AccordionDemo() {
  return (
    <Accordion items={[{ id: 'one', title: 'One', content: 'Content' }]} />
  );
}
