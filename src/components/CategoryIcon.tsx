import {
  Cake,
  Coffee,
  Cookie,
  Croissant,
  CupSoda,
  Donut,
  Gem,
  Gift,
  IceCreamBowl,
  LayoutGrid,
  PieChart,
  Wheat,
} from 'lucide-react';
import { CategoryTile } from '../types';

interface CategoryIconProps {
  name: CategoryTile['iconName'];
  className?: string;
}

export function CategoryIcon({ name, className = 'w-6 h-6' }: CategoryIconProps) {
  switch (name) {
    case 'cake':
      return <Cake className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'cupcake':
      return <CupSoda className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'brownie':
      return <LayoutGrid className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'pastry':
      return <Croissant className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'cookie':
      return <Cookie className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'donut':
      return <Donut className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'cheesecake':
      return <PieChart className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'chocolate':
      return <Gem className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'bread':
      return <Wheat className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'dessert':
      return <IceCreamBowl className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'beverage':
      return <Coffee className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'hamper':
      return <Gift className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
