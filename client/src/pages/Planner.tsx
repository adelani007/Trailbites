import { useState, useMemo } from 'react';
import { Layout } from '@/components/Layout';
import { MEALS, Meal, DietaryPreference } from '@/lib/data';
import { MealCard } from '@/components/MealCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, X, ShoppingBag } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ShoppingListDisplay } from '@/components/ShoppingListDisplay';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Planner() {
  const [search, setSearch] = useState('');
  const [selectedDietary, setSelectedDietary] = useState<DietaryPreference[]>([]);
  // Use a map for meal counts: mealId -> count
  const [plan, setPlan] = useState<Record<string, number>>({});

  const dietaryOptions: DietaryPreference[] = ['vegan', 'vegetarian', 'gluten-free', 'nut-free', 'dairy-free'];

  const filteredMeals = useMemo(() => {
    return MEALS.filter(meal => {
      const matchesSearch = meal.name.toLowerCase().includes(search.toLowerCase()) || 
                            meal.description.toLowerCase().includes(search.toLowerCase());
      
      const matchesDietary = selectedDietary.every(pref => meal.dietary.includes(pref));
      
      return matchesSearch && matchesDietary;
    });
  }, [search, selectedDietary]);

  const toggleDietary = (pref: DietaryPreference) => {
    setSelectedDietary(prev => 
      prev.includes(pref) ? prev.filter(p => p !== pref) : [...prev, pref]
    );
  };

  const updateMealCount = (id: string, delta: number) => {
    setPlan(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: next };
    });
  };

  const totalMeals = Object.values(plan).reduce((a, b) => a + b, 0);
  const totalCalories = Object.entries(plan).reduce((sum, [id, count]) => {
    const meal = MEALS.find(m => m.id === id);
    return sum + (meal ? meal.calories * count : 0);
  }, 0);

  // Generate shopping list items
  const shoppingItems = useMemo(() => {
    return Object.entries(plan).flatMap(([id, count]) => {
      const meal = MEALS.find(m => m.id === id);
      if (!meal) return [];
      // Repeat ingredients for each count of the meal
      // In a real app we'd multiply quantities properly
      return Array(count).fill(meal.ingredients).flat(); 
    });
  }, [plan]);

  return (
    <Layout>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading mb-1">Meal Planner</h1>
            <p className="text-muted-foreground">Select meals to build your pack.</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
             <div className="bg-primary/5 rounded-lg p-3 px-4 flex items-center gap-3 border border-primary/10">
                <div className="text-sm">
                  <span className="font-bold text-primary text-lg">{totalMeals}</span> meals
                </div>
                <div className="h-4 w-px bg-border"></div>
                <div className="text-sm">
                  <span className="font-bold text-primary text-lg">{totalCalories}</span> kcal
                </div>
             </div>
          </div>
        </div>

        <Tabs defaultValue="browse" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:w-[400px] h-12 mb-6 bg-muted/50 p-1">
            <TabsTrigger value="browse" className="text-base font-heading data-[state=active]:bg-background data-[state=active]:shadow-sm">Browse Meals</TabsTrigger>
            <TabsTrigger value="list" className="text-base font-heading data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Shopping List {totalMeals > 0 && `(${totalMeals})`}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 bg-card p-4 rounded-xl border border-border shadow-sm">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search meals (e.g., 'oats', 'curry')" 
                  className="pl-9 bg-background h-11"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-sm font-medium mr-1 text-muted-foreground">Dietary:</span>
                {dietaryOptions.map(opt => (
                  <Badge 
                    key={opt}
                    variant={selectedDietary.includes(opt) ? "default" : "outline"}
                    className="cursor-pointer h-9 px-3 select-none transition-all hover:border-primary/50"
                    onClick={() => toggleDietary(opt)}
                  >
                    {opt}
                    {selectedDietary.includes(opt) && <X className="ml-1 h-3 w-3" />}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMeals.length > 0 ? (
                filteredMeals.map(meal => (
                  <MealCard 
                    key={meal.id} 
                    meal={meal} 
                    count={plan[meal.id] || 0}
                    onAdd={() => updateMealCount(meal.id, 1)}
                    onRemove={() => updateMealCount(meal.id, -1)}
                  />
                ))
              ) : (
                <div className="col-span-full text-center py-20 text-muted-foreground">
                  <p className="text-lg">No meals found matching your criteria.</p>
                  <Button variant="link" onClick={() => {setSearch(''); setSelectedDietary([])}}>Clear filters</Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="list" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-card rounded-xl border border-border shadow-sm p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-heading">Shopping Checklist</h2>
                    <Button variant="outline" size="sm" onClick={() => window.print()}>Print List</Button>
                  </div>
                  <ShoppingListDisplay items={shoppingItems} />
                </div>
              </div>
              
              <div className="lg:col-span-1">
                <div className="bg-primary/5 rounded-xl p-6 border border-primary/10 sticky top-24">
                  <h3 className="font-heading text-xl mb-4 text-primary-foreground text-foreground">Trip Summary</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-border/50">
                      <span className="text-muted-foreground">Total Meals</span>
                      <span className="font-mono font-bold">{totalMeals}</span>
                    </div>
                     <div className="flex justify-between py-2 border-b border-border/50">
                      <span className="text-muted-foreground">Total Calories</span>
                      <span className="font-mono font-bold">{totalCalories}</span>
                    </div>
                     <div className="flex justify-between py-2 border-b border-border/50">
                      <span className="text-muted-foreground">Est. Pack Weight</span>
                      <span className="font-mono font-bold">~{(totalMeals * 0.15).toFixed(1)} kg</span>
                    </div>
                  </div>
                  <div className="mt-6 p-3 bg-background/50 rounded-lg text-xs text-muted-foreground italic">
                    Tip: Pack your spices in small reusable containers or straws to save weight.
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
