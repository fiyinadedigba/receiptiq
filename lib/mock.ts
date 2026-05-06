export type ReceiptPreview = {
  store: string;
  total: number;
  items: number;
  dateLabel: string;
};

export type SummaryData = {
  thisMonth: number;
  lastMonth: number;
  difference: number;
  topReasonKey: string;
};

export type BreakdownItem = { labelKey: string; delta: number };

export type ItemReason = "moreOften" | "priceIncreased" | "premiumSwitch";
export type ItemInsight = {
  itemKey: string;
  delta: number;
  reason: ItemReason;
  contextKey: string;
};

export type SavingsInsight = {
  titleKey: string;
  bodyKey: string;
  tone?: "neutral" | "positive";
};

export const sampleReceipt: ReceiptPreview = {
  store: "REWE",
  total: 68.4,
  items: 23,
  dateLabel: "May 2026",
};

export const summary: SummaryData = {
  thisMonth: 312.8,
  lastMonth: 271.6,
  difference: 41.2,
  topReasonKey: "mock.topReason",
};

export const breakdown: BreakdownItem[] = [
  { labelKey: "mock.categories.snacks", delta: 14 },
  { labelKey: "mock.categories.readyMeals", delta: 11 },
  { labelKey: "mock.categories.drinks", delta: 7 },
];

export const itemInsights: ItemInsight[] = [
  {
    itemKey: "mock.items.milk",
    delta: 4.2,
    reason: "priceIncreased",
    contextKey: "mock.itemContexts.milk",
  },
  {
    itemKey: "mock.items.paprika",
    delta: 2.1,
    reason: "moreOften",
    contextKey: "mock.itemContexts.paprika",
  },
  {
    itemKey: "mock.items.frozenPizza",
    delta: 6.4,
    reason: "premiumSwitch",
    contextKey: "mock.itemContexts.frozenPizza",
  },
];

export const basketExtraItems = 8;

export const savingsInsights: SavingsInsight[] = [
  {
    titleKey: "mock.savings.milk.title",
    bodyKey: "mock.savings.milk.body",
    tone: "positive",
  },
  {
    titleKey: "mock.savings.switch3.title",
    bodyKey: "mock.savings.switch3.body",
    tone: "positive",
  },
  {
    titleKey: "mock.savings.readyMeals.title",
    bodyKey: "mock.savings.readyMeals.body",
    tone: "neutral",
  },
];
