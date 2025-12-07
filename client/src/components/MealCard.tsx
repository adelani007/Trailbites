import { Meal } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Minus, Info } from 'lucide-react';

interface MealCardProps {
  meal: Meal;
  count: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function MealCard({ meal, count, onAdd, onRemove }: MealCardProps) {
  // Determine badge color based on type
  const typeColor = {
    breakfast: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    lunch: 'bg-green-100 text-green-800 border-green-200',
    dinner: 'bg-blue-100 text-blue-800 border-blue-200',
    snack: 'bg-purple-100 text-purple-800 border-purple-200',
  }[meal.type];

  return (
    <Card className="h-full flex flex-col overflow-hidden transition-all hover:shadow-md border-border">
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline" className={`capitalize ${typeColor} font-semibold border`}>
            {meal.type}
          </Badge>
          <span className="text-xs font-mono text-muted-foreground font-bold">{meal.calories} kcal • {meal.weight}</span>
        </div>
        <CardTitle className="text-xl leading-tight mb-1">{meal.name}</CardTitle>
        <CardDescription className="line-clamp-2 text-sm">{meal.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="p-4 pt-2 flex-1">
        <div className="flex flex-wrap gap-1.5 mt-2">
          {meal.dietary.map(d => (
            <Badge key={d} variant="secondary" className="text-[10px] uppercase tracking-wider font-bold bg-muted text-muted-foreground">
              {d}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-4 bg-muted/30 border-t border-border/50 flex items-center justify-between gap-4">
        {count === 0 ? (
          <Button 
            onClick={onAdd} 
            className="w-full touch-target font-bold tracking-wide"
            variant="default"
            aria-label={`Add ${meal.name} to plan`}
          >
            <Plus className="mr-2 h-4 w-4" /> Add to Plan
          </Button>
        ) : (
          <div className="flex items-center justify-between w-full bg-background rounded-md border border-input p-1 shadow-sm">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onRemove}
              className="h-8 w-8 rounded-sm hover:bg-destructive/10 hover:text-destructive touch-target"
              aria-label={`Remove one ${meal.name}`}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="font-heading font-bold text-lg w-8 text-center" aria-label={`${count} added`}>
              {count}
            </span>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onAdd}
              className="h-8 w-8 rounded-sm hover:bg-primary/10 hover:text-primary touch-target"
              aria-label={`Add another ${meal.name}`}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
