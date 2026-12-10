/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Mercadeo Empresario',

  description: 'Marketing tool reviews, growth guides and ad strategy breakdowns from Mercadeo Empresario.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mercadeoempresario.com',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Marketing Tool Reviews',
      slug: 'tool-reviews',
      description: 'Marketing Tool Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Marketing Guides',
      slug: 'marketing-guides',
      description: 'Marketing Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Ad Strategies',
      slug: 'ad-strategies',
      description: 'Ad Strategies articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Content Marketing',
      slug: 'content-marketing',
      description: 'Content Marketing articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Analytics Guides',
      slug: 'analytics-guides',
      description: 'Analytics Guides articles and buying advice',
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
