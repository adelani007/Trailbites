import { Ingredient } from '@/lib/data';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ShoppingListProps {
  items: Ingredient[];
}

export function ShoppingListDisplay({ items }: ShoppingListProps) {
  // Group by category
  const grouped = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, Ingredient[]>);

  // Consolidate duplicates (basic logic for prototype)
  const consolidate = (ingredients: Ingredient[]) => {
    const map = new Map<string, string[]>();
    ingredients.forEach(i => {
      const existing = map.get(i.name) || [];
      existing.push(i.amount);
      map.set(i.name, existing);
    });
    return Array.from(map.entries()).map(([name, amounts]) => ({
      name,
      amount: amounts.join(' + ') // Simple concatenation for prototype
    }));
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed border-muted-foreground/20 rounded-xl bg-muted/10">
        <p className="text-muted-foreground font-medium">Your pack is empty.</p>
        <p className="text-sm text-muted-foreground mt-1">Add meals to generate a list.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([category, ingredients]) => (
        <Card key={category} className="overflow-hidden border-none shadow-sm ring-1 ring-border/50">
          <CardHeader className="bg-muted/30 py-3 px-4 border-b border-border/50">
            <CardTitle className="capitalize text-lg font-heading tracking-wide text-foreground/80">
              {category.replace('-', ' ')}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y divide-border/30">
              {consolidate(ingredients).map((item, idx) => (
                <li key={`${item.name}-${idx}`} className="flex items-start gap-3 p-4 hover:bg-muted/10 transition-colors">
                  <Checkbox 
                    id={`item-${category}-${idx}`} 
                    className="mt-1 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor={`item-${category}-${idx}`}
                      className="text-base font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {item.name}
                    </label>
                    <p className="text-sm text-muted-foreground font-mono">
                      {item.amount}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
