import React from 'react';
import { SiteDataProvider } from '../context/SiteDataContext';

export default function AppProviders({ children }) {
  return <SiteDataProvider>{children}</SiteDataProvider>;
}
