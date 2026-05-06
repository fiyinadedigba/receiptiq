import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { ReceiptPreview } from "@/lib/mock";

function formatEUR(value: number) {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(value);
}

export function ReceiptCard({
  receipt,
  labels,
}: {
  receipt: ReceiptPreview;
  labels: { store: string; total: string; items: string; date: string };
}) {
  return (
    <Card className="overflow-hidden">
      <CardHeader
        title={
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-zinc-900 text-white flex items-center justify-center text-[12px] font-semibold dark:bg-white dark:text-zinc-900">
              {receipt.store.slice(0, 1)}
            </div>
            <div className="min-w-0">
              <div className="truncate">{receipt.store}</div>
              <div className="mt-0.5 text-[12px] font-medium text-zinc-500 dark:text-zinc-400">
                {receipt.dateLabel}
              </div>
            </div>
          </div>
        }
      />
      <CardBody>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-zinc-200/70 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/5">
            <div className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">
              {labels.total}
            </div>
            <div className="mt-1 text-[18px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              {formatEUR(receipt.total)}
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-200/70 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/5">
            <div className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">
              {labels.items}
            </div>
            <div className="mt-1 text-[18px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              {receipt.items}
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

