import React, { createContext, useContext, useEffect, useState } from 'react';
import { fetchSiteData } from '../services/siteService';

const SiteDataContext = createContext({
  content: null,
  services: [],
  testimonials: [],
  loaded: false,
});

export function SiteDataProvider({ children }) {
  const [state, setState] = useState({
    content: null,
    services: [],
    testimonials: [],
    loaded: false,
  });

  useEffect(() => {
    let active = true;
    fetchSiteData()
      .then((data) => {
        if (!active) return;
        setState({
          content: data.content || null,
          services: Array.isArray(data.services) ? data.services : [],
          testimonials: Array.isArray(data.testimonials) ? data.testimonials : [],
          loaded: true,
        });
      })
      .catch(() => {
        if (!active) return;
        setState((prev) => ({ ...prev, loaded: true }));
      });
    return () => {
      active = false;
    };
  }, []);

  return <SiteDataContext.Provider value={state}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
