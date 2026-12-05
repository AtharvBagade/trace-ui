import { Card, CardHeader, CardTitle, CardContent } from '../../components';

export const order = 20;
export const title = 'Card';

export default function CardDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Card</CardTitle>
      </CardHeader>
      <CardContent>Content</CardContent>
    </Card>
  );
}
