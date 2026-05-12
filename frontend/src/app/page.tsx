import Hero from '@/components/landing/Hero';
import Stats from '@/components/landing/Stats';
import Categories from '@/components/landing/Categories';
import TrendingCourses from '@/components/landing/TrendingCourses';

export default function Home() {
  return (
    <div className="flex flex-col gap-0 min-h-screen">
      <Hero />
      <Stats />
      <TrendingCourses />
      <Categories />
    </div>
  );
}