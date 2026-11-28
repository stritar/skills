import type * as PageTree from 'fumadocs-core/page-tree';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type { ReactNode } from 'react';
import { NewSkillsProvider } from '@/components/new-skills';
import { FullSearchTrigger, SmallSearchTrigger } from '@/components/search-trigger';
import { SidebarSkillItem } from '@/components/sidebar-item';
import { Badge } from '@/components/ui/badge';
import { getManifest } from '@/lib/content';
import { getSource } from '@/lib/source';
import { urlKey } from '@/lib/url-key';

// Category folders start closed, so a badge on a skill inside one is not seen
// until the folder is opened. A folder holding new skills says how many.
function markNewFolders(tree: PageTree.Root, newUrls: Set<string>): PageTree.Root {
  const visit = (node: PageTree.Node): PageTree.Node => {
    if (node.type !== 'folder') return node;
    const children = node.children.map(visit);
    const count = children.filter((c) => c.type === 'page' && newUrls.has(urlKey(c.url))).length;
    if (count === 0) return { ...node, children };
    return {
      ...node,
      children,
      name: (
        <>
          <span className="min-w-0 truncate">{node.name}</span>
          <Badge className="ms-2">{count} new</Badge>
        </>
      ),
    };
  };
  return { ...tree, children: tree.children.map(visit) };
}

export default function Layout({ children }: { children: ReactNode }) {
  const manifest = getManifest();
  const newUrls = manifest.skills.filter((s) => s.meta.new).map((s) => s.url);
  return (
    <NewSkillsProvider urls={newUrls}>
      <DocsLayout
        tree={markNewFolders(getSource().getPageTree(), new Set(newUrls.map(urlKey)))}
        nav={{ title: <span className="font-semibold">{manifest.title}</span> }}
        githubUrl={manifest.repo?.url}
        sidebar={{ defaultOpenLevel: 0, components: { Item: SidebarSkillItem } }}
        slots={{ searchTrigger: { sm: SmallSearchTrigger, full: FullSearchTrigger } }}
      >
        {children}
      </DocsLayout>
    </NewSkillsProvider>
  );
}
