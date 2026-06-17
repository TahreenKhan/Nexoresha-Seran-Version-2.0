import React from 'react';
import { Hero } from '../components/Hero';
import { BrandStory } from '../components/BrandStory';
import { Categories } from '../components/Categories';
import { FeaturedCollection } from '../components/FeaturedCollection';
import { LatestArrivals } from '../components/LatestArrivals';
import { WhyChoose } from '../components/WhyChoose';
import { Reviews } from '../components/Reviews';
import { Contact } from '../components/Contact';
import type { Perfume } from '../data/perfumes';

interface HomeProps {
  onViewDetails: (perfume: Perfume) => void;
}

export const Home: React.FC<HomeProps> = ({ onViewDetails }) => {
  return (
    <main className="animate-fade-in">
      <Hero />
      <BrandStory />
      <Categories />
      <FeaturedCollection onViewDetails={onViewDetails} />
      <LatestArrivals onViewDetails={onViewDetails} />
      <WhyChoose />
      <Reviews />
      <Contact />
    </main>
  );
};
