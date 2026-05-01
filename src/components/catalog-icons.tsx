import type { LucideProps } from "lucide-react";
import {
  Apple,
  Beef,
  Carrot,
  Croissant,
  Droplets,
  Egg,
  Fish,
  GlassWater,
  Leaf,
  Milk,
  Nut,
  Popcorn,
  Sandwich,
  Sparkles,
  SprayCan,
  Store,
} from "lucide-react";

type IconComponent = (props: LucideProps) => JSX.Element;

const categoryIconMap: Record<string, IconComponent> = {
  fruits: Apple,
  vegetables: Leaf,
  dairy: Milk,
  snacks: Popcorn,
  beverages: GlassWater,
  household: SprayCan,
  bakery: Croissant,
  meat: Beef,
};

const productIconMap: Record<string, IconComponent> = {
  p1: Sparkles,
  p2: Apple,
  p3: Apple,
  p4: Leaf,
  p5: Carrot,
  p6: Leaf,
  p7: Milk,
  p8: Milk,
  p9: Sandwich,
  p10: Nut,
  p11: Popcorn,
  p12: Popcorn,
  p13: Droplets,
  p14: GlassWater,
  p15: GlassWater,
  p16: SprayCan,
  p17: Store,
  p18: Croissant,
  p19: Croissant,
  p20: Egg,
  p21: Beef,
  p22: Fish,
  p23: Apple,
  p24: Carrot,
};

export function CategoryIcon({ id, ...props }: { id: string } & LucideProps) {
  const Icon = categoryIconMap[id] ?? Store;
  return <Icon {...props} />;
}

export function ProductIcon({ id, ...props }: { id: string } & LucideProps) {
  const Icon = productIconMap[id] ?? Store;
  return <Icon {...props} />;
}
