import { Header } from '@/components/header';
import { LotteryTabs } from '@/components/lottery-tabs';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col items-center p-4 md:p-8">
        <div className="w-full max-w-6xl">
          <LotteryTabs />
        </div>
      </main>
    </div>
  );
}
