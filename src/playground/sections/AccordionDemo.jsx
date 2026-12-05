import { Accordion } from '../../components';

export default function AccordionDemo() {
  return (
    <Accordion items={[{ id: 'one', title: 'One', content: 'Content' }]} />
  );
}
