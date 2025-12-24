import dynamic from 'next/dynamic';
import { Interface } from '@/components/UI/Interface';

const Experience = dynamic(() => import('@/components/Experience').then((m) => m.Experience), {
  ssr: false
});

export default function Home() {
  return (
    <main className="app-shell">
      <div className="panel canvas-wrapper">
        <Experience />
      </div>
      <Interface />
    </main>
  );
}

