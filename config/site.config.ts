/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Mercadeo Empresario',

  description: 'Marketing tool reviews, growth guides and ad strategy breakdowns from Mercadeo Empresario.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mercadeoempresario.com',

  contactEmail: 'info@mercadeoempresario.com',

  categories: [
    {
      id: 'category-1',
      name: 'Tool Reviews',
      slug: 'tool-reviews',
      description: 'Marketing tools reviewed against their price tag',
    },
    {
      id: 'category-2',
      name: 'Tool Comparisons',
      slug: 'tool-comparisons',
      description: 'Marketing stacks compared feature by feature',
    },
    {
      id: 'category-3',
      name: 'Marketing Guides',
      slug: 'marketing-guides',
      description: 'Growth tactics that still work',
    },
    {
      id: 'category-4',
      name: 'Analytics Guides',
      slug: 'analytics-guides',
      description: 'Measurement without the vanity metrics',
    },
    {
      id: 'category-5',
      name: 'Best Value Picks',
      slug: 'best-marketing-picks',
      description: 'The marketing tools worth paying for',
    },
  ],
};

/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
