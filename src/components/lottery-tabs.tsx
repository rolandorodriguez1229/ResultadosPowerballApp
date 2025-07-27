
"use client";

import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LotteryCard } from "@/components/lottery-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { LotteryResult } from '@/lib/types';

export function LotteryTabs() {
  const [powerballResults, setPowerballResults] = useState<LotteryResult[]>([]);
  const [megaMillionsResults, setMegaMillionsResults] = useState<LotteryResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const pbQuery = query(collection(db, 'powerballResults'), orderBy('date', 'desc'));
        const pbSnapshot = await getDocs(pbQuery);
        const pbData = pbSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LotteryResult));
        setPowerballResults(pbData);

        const mmQuery = query(collection(db, 'megaMillionsResults'), orderBy('date', 'desc'));
        const mmSnapshot = await getDocs(mmQuery);
        const mmData = mmSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LotteryResult));
        setMegaMillionsResults(mmData);

      } catch (error) {
        console.error("Error fetching lottery results:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  if (loading) {
    return (
        <div className="w-full">
            <Skeleton className="h-12 w-full mb-2" />
            <Skeleton className="h-96 w-full" />
        </div>
    );
  }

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
        {latestPowerball ? (
            <LotteryCard
            lotteryData={latestPowerball}
            historicalData={powerballResults}
            logoUrl="https://placehold.co/150x40.png"
            data-ai-hint="powerball logo"
            />
        ) : (
            <p className="text-center p-8">No hay resultados de Powerball para mostrar.</p>
        )}
      </TabsContent>
      <TabsContent value="mega-millions">
        {latestMegaMillions ? (
            <LotteryCard
            lotteryData={latestMegaMillions}
            historicalData={megaMillionsResults}
            logoUrl="https://placehold.co/150x40.png"
            data-ai-hint="mega millions logo"
            />
        ) : (
            <p className="text-center p-8">No hay resultados de Mega Millions para mostrar.</p>
        )}
      </TabsContent>
    </Tabs>
  );
}
