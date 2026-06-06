import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function ErrorCard({ title, description }: { title: string; description?: string | undefined }) {
  return (
    <Card className="border-destructive/30">
      <CardHeader>
        <CardTitle className="text-destructive">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      {description && <CardContent className="text-sm text-muted-foreground">{description}</CardContent>}
    </Card>
  );
}
