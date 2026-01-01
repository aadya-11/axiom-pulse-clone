import { TokenColumn } from '@/src/components/TokenColumn/TokenColumn';

export default function Page() {
  return (
    <div className="grid grid-cols-3 p-6">
      <TokenColumn title="New Pairs" />
      <TokenColumn title="Final Stretch" />
      <TokenColumn title="Migrated" />
    </div>
  );
}
