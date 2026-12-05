import { Input, Textarea } from '../../components';

export const order = 80;
export const title = 'Input and textarea';

export default function InputDemo() {
  return (
    <>
      <Input label="Input" />
      <Textarea label="Textarea" />
    </>
  );
}
