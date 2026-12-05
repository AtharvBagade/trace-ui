import { Hero, SectionHeader } from '../../components';

export const order = 160;
export const title = 'Hero and section header';

export default function HeroDemo() {
  return (
    <>
      <Hero title="Hero" />
      <SectionHeader title="Section header" />
    </>
  );
}
