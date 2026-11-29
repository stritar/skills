'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { urlKey } from '@/lib/url-key';

// The URLs of the skills the content build marked new. The sidebar's item slot
// takes no props of its own, so the layout hands the set down through context.
const NewSkillsContext = createContext<ReadonlySet<string>>(new Set());

export function NewSkillsProvider({ urls, children }: { urls: string[]; children: ReactNode }) {
  return <NewSkillsContext.Provider value={new Set(urls.map(urlKey))}>{children}</NewSkillsContext.Provider>;
}

export function useIsNewSkill(url: string): boolean {
  return useContext(NewSkillsContext).has(urlKey(url));
}
