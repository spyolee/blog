// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://seungpyo.dev',
	integrations: [mdx(), sitemap()],
	// The post list lives on the home page; send the old list URL there.
	redirects: {
		'/blog': '/',
	},
});
