import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LotteryCard } from "@/components/lottery-card";
import { powerballResults, megaMillionsResults } from "@/lib/data";

export function LotteryTabs() {
  const latestPowerball = powerballResults[0];
  const latestMegaMillions = megaMillionsResults[0];

  return (
    <Tabs defaultValue="powerball" className="w-full">
      <TabsList className="grid w-full grid-cols-2 h-auto">
        <TabsTrigger value="powerball" className="py-2.5">
          <span className="font-bold text-lg">Powerball</span>
        </TabsTrigger>
        <TabsTrigger value="mega-millions" className="py-2.5">
          <span className="font-bold text-lg">Mega Millions</span>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="powerball">
        <LotteryCard
          lotteryData={latestPowerball}
          historicalData={powerballResults}
          logoUrl="https://placehold.co/150x40.png"
          data-ai-hint="powerball logo"
        />
      </TabsContent>
      <TabsContent value="mega-millions">
        <LotteryCard
          lotteryData={latestMegaMillions}
          historicalData={megaMillionsResults}
          logoUrl="https://placehold.co/150x40.png"
          data-ai-hint="mega millions logo"
        />
      </TabsContent>
    </Tabs>
  );
}
