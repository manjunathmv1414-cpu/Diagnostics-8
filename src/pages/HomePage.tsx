import React from 'react';
import { HomeSectionsUpper } from '../components/HomeSectionsUpper';
import { HomeSectionsLower } from '../components/HomeSectionsLower';

export const HomePage: React.FC = () => {
  return (
    <div>
      <HomeSectionsUpper />
      <HomeSectionsLower />
    </div>
  );
};
