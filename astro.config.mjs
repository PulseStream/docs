// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.pulsestream.ai',
	integrations: [
		starlight({
			title: 'PulseStream',
			head: [
				{
					tag: 'script',
					content: `
						document.addEventListener('click', (e) => {
							const anchor = e.target.closest('.sl-anchor-link');
							if (!anchor) return;
							e.preventDefault();
							const url = anchor.href;
							history.pushState(null, '', url);
							navigator.clipboard.writeText(url);
							const icon = anchor.querySelector('.sl-anchor-icon');
							if (icon) {
								icon.style.opacity = '1';
								icon.style.color = 'var(--sl-color-accent)';
								setTimeout(() => { icon.style.color = ''; }, 1000);
							}
						});
					`,
				},
			],
			logo: {
				light: './src/assets/logo-light.svg',
				dark: './src/assets/logo-dark.svg',
				replacesTitle: false,
			},
			favicon: '/favicon.svg',
			customCss: ['./src/styles/custom.css'],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/pulsestream' },
			],
			editLink: {
				baseUrl: 'https://github.com/PulseStream/docs/edit/main/',
			},
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Introduction', slug: '' },
						{ label: 'Installation', slug: 'installation' },
						{ label: 'Quick Start', slug: 'getting-started/quick-start' },
						{ label: 'Agent Installation', slug: 'getting-started/agent-installation' },
						{ label: 'Infrastructure Costs', slug: 'getting-started/infrastructure-costs' },
					],
				},
				{
					label: 'MCP Integration',
					items: [
						{ label: 'Setup', slug: 'mcp/setup' },
						{ label: 'Usage Guide', slug: 'mcp/usage-guide' },
						{ label: 'Tools Reference', slug: 'mcp/tools-reference' },
					],
				},
				{
					label: 'Integrations',
					items: [
						{ label: 'Slack', slug: 'integrations/slack' },
					],
				},
				{
					label: 'Troubleshooting',
					items: [
						{ label: 'Connection Issues', slug: 'troubleshooting/connection' },
					],
				},
				{
					label: 'Updates',
					items: [
						{ label: 'Changelog', slug: 'changelog' },
					],
				},
			],
		}),
	],
});
