import { Hero } from '../components/Hero';
import { FeaturedCategories } from '../components/FeaturedCategories';
import { Bestsellers } from '../components/Bestsellers';
import { Product } from '../types';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onCategoryClick: (category: string) => void;
  onViewDetails: (product: Product) => void;
}

export function HomePage({ onNavigate, onCategoryClick, onViewDetails }: HomePageProps) {
  return (
    <div className="min-h-screen">
      <Hero onShopNow={() => onNavigate('products')} onViewCategories={() => onNavigate('categories')} />
      <FeaturedCategories onCategoryClick={onCategoryClick} />
      <Bestsellers onViewDetails={onViewDetails} />
    </div>
  );
}
