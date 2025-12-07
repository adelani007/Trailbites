import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ArrowRight, Leaf, ShieldCheck, Scale } from 'lucide-react';
import heroImage from '@assets/generated_images/scenic_mountain_landscape_for_hiking_app_background.png';

export default function Home() {
  return (
    <Layout>
      <div className="relative rounded-3xl overflow-hidden min-h-[500px] md:min-h-[600px] flex items-center justify-center text-center px-4 mb-12 shadow-xl ring-1 ring-border/50">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
           <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 backdrop-blur-[1px]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white tracking-tight drop-shadow-lg">
            Fuel Your Next Adventure
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium max-w-xl mx-auto leading-relaxed drop-shadow-md">
            Plan nutritious, lightweight meals tailored to your dietary needs. 
            Generate smart shopping lists instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/planner">
              <Button size="lg" className="h-14 px-8 text-lg font-bold bg-secondary hover:bg-secondary/90 text-white border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 touch-target">
                Start Planning <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
            <Leaf className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-heading mb-2">Dietary Friendly</h3>
          <p className="text-muted-foreground">Filter by vegan, gluten-free, nut-free options and more. Never worry about ingredients on the trail.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
            <Scale className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-heading mb-2">Ultralight Focus</h3>
          <p className="text-muted-foreground">Every gram counts. View calorie-to-weight ratios and pack weights for every meal.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-heading mb-2">Adventure Ready</h3>
          <p className="text-muted-foreground">Detailed shopping lists categorized by grocery aisle. Durable meal cards for offline use.</p>
        </div>
      </div>
    </Layout>
  );
}
