import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import NotFound from '@/pages/not-found';

// Components
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import MemoryWall from '@/components/MemoryWall';
import Story from '@/components/Story';
import Footer from '@/components/Footer';
import PhoneBooth from '@/components/PhoneBooth';

const queryClient = new QueryClient();

function Home() {
  return (
    <main className="w-full bg-[#1D1D1F] selection:bg-[#C8960C] selection:text-white">
      <Hero />
      <Gallery />
      <MemoryWall />
      <Story />
      <Footer />
      <PhoneBooth />
    </main>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
