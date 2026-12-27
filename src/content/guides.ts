import type { IconType } from '@/components/icons';
import {
	Building,
	Chart,
	Chat,
	CreditCard,
	Cube,
	Envelope,
	FilePdf,
	Folder,
	Globe,
	Images,
	Layout,
	Lifebuoy,
	Lightning,
	PaintBrush,
	Plug,
	Puzzle,
	Report,
	Rocket,
	Shield,
	SidebarIcon,
	Squares,
	Stack,
	Storefront,
	Table,
	User,
	Webhooks,
} from '@/components/icons';
import type { Tone } from '@/lib/tones';

/**
 * Every guide: everything someone using MINT needs — their account,
 * organization, projects, the builders, records, and taking a project live
 * (public API, customers, websites, analytics).
 *
 * The same guides were first written inside the app (admin
 * src/app/user-docs); the app's "How this works" links point here with the
 * same paths and #anchors, so keep both in step. Add a guide here when you
 * add its page, or it can't be found. Topic ids must match the guide's own
 * SECTIONS.
 */

export type Guide = {
	href: string;
	/** Short name, for the header. */
	title: string;
	/** Full name, for its page and the home page. */
	name: string;
	description: string;
	icon: IconType;
	/** The heading it's listed under on the home page. */
	group: string;
	/** A few of the guide's sections — ids must match the guide's own SECTIONS. */
	topics: { id: string; title: string }[];
};

export const GUIDES: Guide[] = [
	{
		href: '/getting-started',
		title: 'Get started',
		name: 'Getting started',
		description: 'Sign up, find your way around, and go from an empty project to your first page of records.',
		icon: Rocket,
		group: 'Start here',
		topics: [
			{ id: 'sign-up', title: 'Signing up' },
			{ id: 'tour', title: 'Finding your way around' },
			{ id: 'first-project', title: 'Your first project' },
			{ id: 'first-model', title: 'Your first model' },
		],
	},
	{
		href: '/account',
		title: 'Account',
		name: 'Your account & security',
		description: 'Your profile and password, two-step sign-in with passkeys and codes, your signed-in devices, how the panel looks, and the MINT app for your phone.',
		icon: Shield,
		group: 'Start here',
		topics: [
			{ id: 'profile', title: 'Profile' },
			{ id: 'password', title: 'Password' },
			{ id: 'overview', title: 'Two-factor sign-in' },
			{ id: 'devices', title: 'Signed-in devices' },
			{ id: 'install-app', title: 'The MINT app' },
		],
	},
	{
		href: '/organization',
		title: 'Organization',
		name: 'Your organization',
		description: 'Your company or team: inviting people, which projects they open, what each role may do, and several organizations.',
		icon: Building,
		group: 'Organization & projects',
		topics: [
			{ id: 'organizations', title: 'Organizations' },
			{ id: 'invitations', title: 'Inviting people' },
			{ id: 'project-access', title: 'Which projects people open' },
			{ id: 'roles', title: 'Roles and permissions' },
		],
	},
	{
		href: '/email',
		title: 'Email',
		name: 'Email',
		description: 'Send your emails to customers from your own address: connect email accounts to a project, test them green or red, pick the default, design how your emails look, and see everything that went out.',
		icon: Envelope,
		group: 'Organization & projects',
		topics: [
			{ id: 'email', title: 'Who sends what' },
			{ id: 'email-accounts', title: 'A project’s email accounts' },
			{ id: 'connect-email', title: 'Connecting an account' },
			{ id: 'default-account', title: 'The default account' },
			{ id: 'email-designs', title: 'How your emails look' },
			{ id: 'email-server', title: 'Your organization’s email server' },
			{ id: 'providers', title: 'Common providers' },
			{ id: 'email-test', title: 'Testing it' },
			{ id: 'email-log', title: 'What was sent' },
		],
	},
	{
		href: '/projects',
		title: 'Projects',
		name: 'Projects',
		description: 'Apps and websites — each a workspace of its own, with its own models, pages, sidebar, dashboard and API.',
		icon: Folder,
		group: 'Organization & projects',
		topics: [
			{ id: 'kinds', title: 'Apps and websites' },
			{ id: 'create', title: 'Creating a project' },
			{ id: 'media-library', title: 'Media library' },
			{ id: 'archive', title: 'Archiving and deleting' },
		],
	},
	{
		href: '/templates',
		title: 'Templates',
		name: 'Starting from a template',
		description: 'A ready-made app, API or website built into a new project: choosing one, its questions, the build, and what you get.',
		icon: Stack,
		group: 'Organization & projects',
		topics: [
			{ id: 'templates', title: 'What a template is' },
			{ id: 'start-from', title: 'Choosing one' },
			{ id: 'template-questions', title: 'The questions' },
			{ id: 'template-build', title: 'While it builds' },
			{ id: 'after-template', title: 'After it’s built' },
			{ id: 'template-list', title: 'The templates' },
		],
	},
	{
		href: '/models',
		title: 'Models',
		name: 'Models',
		description: 'Describe the things your project keeps — customers, orders, bookings — and get a table, form, filters and detail page for each.',
		icon: Cube,
		group: 'Build',
		topics: [
			{ id: 'models-wizard', title: 'Creating a model' },
			{ id: 'models-fields', title: 'Fields' },
			{ id: 'models-links', title: 'Linking models' },
			{ id: 'models-access', title: 'Private records' },
			{ id: 'models-signin', title: 'Sign-in' },
		],
	},
	{
		href: '/pages',
		title: 'Pages',
		name: 'Pages: tables, forms & detail pages',
		description: 'Fine-tune how each model looks and works — its table, filters, form and detail page — with drafts you publish.',
		icon: Layout,
		group: 'Build',
		topics: [
			{ id: 'workflow', title: 'Drafts and publishing' },
			{ id: 'table', title: 'Table' },
			{ id: 'form', title: 'Form' },
			{ id: 'view', title: 'Detail page and tabs' },
			{ id: 'linked-relationships', title: 'Linked Relationships' },
		],
	},
	{
		href: '/sidebar',
		title: 'Sidebar',
		name: 'Sidebar',
		description: 'Arrange your project’s sidebar: its sections, its pages, their icons, and who sees each one.',
		icon: SidebarIcon,
		group: 'Build',
		topics: [
			{ id: 'arrange', title: 'Arranging' },
			{ id: 'icons', title: 'Icons' },
			{ id: 'access', title: 'Who sees a page' },
		],
	},
	{
		href: '/dashboard',
		title: 'Dashboard',
		name: 'Dashboard',
		description: 'Choose the numbers, charts and recent lists on your project’s home page.',
		icon: Squares,
		group: 'Build',
		topics: [
			{ id: 'widgets', title: 'Widgets' },
			{ id: 'charts', title: 'Charts' },
			{ id: 'access', title: 'Who sees what' },
		],
	},
	{
		href: '/reports',
		title: 'Reports',
		name: 'Reports, panel users & panel roles',
		description: 'Reports your team runs and downloads (CSV, Excel, PDF), and the people who work in your project from their own panel — with roles that say what each may do.',
		icon: Report,
		group: 'Build',
		topics: [
			{ id: 'reports', title: 'Reports' },
			{ id: 'build-report', title: 'Making a report' },
			{ id: 'panel-users', title: 'Panel users' },
			{ id: 'demo-login', title: 'Demo login' },
			{ id: 'panel-roles', title: 'Panel roles' },
		],
	},
	{
		href: '/pdf-templates',
		title: 'PDF templates',
		name: 'PDF templates',
		description: 'Design the invoices, bills and receipts your records download as PDFs — from a starter, from nothing, or with AI.',
		icon: FilePdf,
		group: 'Build',
		topics: [
			{ id: 'match', title: 'Matching your fields' },
			{ id: 'designer', title: 'The designer' },
			{ id: 'download', title: 'Downloading' },
		],
	},
	{
		href: '/media',
		title: 'Media',
		name: 'Media',
		description: 'Your project’s images, videos and files — folders, uploads, links and the trash.',
		icon: Images,
		group: 'Build',
		topics: [
			{ id: 'folders', title: 'Folders' },
			{ id: 'upload', title: 'Uploading' },
			{ id: 'trash', title: 'Trash' },
		],
	},
	{
		href: '/automations',
		title: 'Automations',
		name: 'Automations',
		description: 'When a record is created, changed, deleted or reaches a date: notify people, send an email, call a webhook, update or create a record.',
		icon: Lightning,
		group: 'Build',
		topics: [
			{ id: 'automation-trigger', title: 'When it runs' },
			{ id: 'automation-date', title: 'When a date is reached' },
			{ id: 'automation-actions', title: 'What it does' },
			{ id: 'automation-emails', title: 'Seeing and resending emails' },
			{ id: 'automation-runs', title: 'Runs' },
		],
	},
	{
		href: '/chatbot',
		title: 'Chatbot',
		name: 'AI chatbot',
		description: 'An AI that answers your website and Messenger visitors from what you tell it, with your own AI key, and hands leads to your team.',
		icon: Chat,
		group: 'Build',
		topics: [
			{ id: 'chatbot-key', title: 'AI and key' },
			{ id: 'chatbot-knowledge', title: 'What it knows' },
			{ id: 'hades-learn', title: 'Hades: learn from files and websites' },
			{ id: 'chatbot-try', title: 'Trying it' },
			{ id: 'chatbot-install', title: 'Putting it on your site' },
			{ id: 'chatbot-cloudflare', title: 'Through Cloudflare' },
			{ id: 'social-bot', title: 'Social bot: Messenger and Instagram' },
		],
	},
	{
		href: '/chatbot-voice',
		title: 'Chatbot voice',
		name: 'Voice for the chatbot',
		description: 'Let visitors talk to the bot and hear the answer, with your own speech-service key: OpenAI, ElevenLabs, Deepgram, Google, Azure and more.',
		icon: Chat,
		group: 'Build',
		topics: [
			{ id: 'voice', title: 'What voice does' },
			{ id: 'voice-pick', title: 'Who hears, who speaks' },
			{ id: 'voice-openai', title: 'Getting an OpenAI key' },
			{ id: 'voice-elevenlabs', title: 'Getting an ElevenLabs key' },
			{ id: 'voice-azure', title: 'Getting an Azure key' },
		],
	},
	{
		href: '/connect-ai',
		title: 'Connect AI',
		name: 'Build with your own AI',
		description: 'Connect Claude, ChatGPT or another AI assistant to a project and build models by describing them.',
		icon: Plug,
		group: 'Build',
		topics: [
			{ id: 'mcp-keys', title: 'Project keys' },
			{ id: 'mcp-connect', title: 'Connecting your assistant' },
			{ id: 'conversation', title: 'What to ask' },
		],
	},
	{
		href: '/records',
		title: 'Records',
		name: 'Working with records',
		description: 'The everyday work: adding, finding, editing, exporting and importing the records in your project.',
		icon: Table,
		group: 'Everyday work',
		topics: [
			{ id: 'tables', title: 'Tables' },
			{ id: 'find', title: 'Search and filters' },
			{ id: 'bulk', title: 'Working on many rows' },
			{ id: 'history', title: 'History and undo' },
		],
	},
	{
		href: '/public-api',
		title: 'API',
		name: 'API',
		description: 'Endpoints for your own website, app or server — generated from your models or made one by one, each with who may call it, rules on its records, its fields, filters and pages; server keys for your own server.',
		icon: Webhooks,
		group: 'Go live',
		topics: [
			{ id: 'api-generate', title: 'Generate from a model' },
			{ id: 'api-customer-sign-in', title: 'Customer sign-in' },
			{ id: 'api-access', title: 'Who can call it' },
			{ id: 'api-conditions', title: 'Rules: which records' },
			{ id: 'api-keys', title: 'Server keys' },
			{ id: 'list', title: 'Listing and paging' },
			{ id: 'filters', title: 'Filters' },
			{ id: 'search', title: 'Search' },
			{ id: 'errors', title: 'Errors and limits' },
		],
	},
	{
		href: '/customers',
		title: 'Customers',
		name: 'Customers & sign-in',
		description: 'Let the people who use your site or app create an account and sign in — with a ready-made widget or your own form.',
		icon: User,
		group: 'Go live',
		topics: [
			{ id: 'widget', title: 'The sign-in widget' },
			{ id: 'mint-auth', title: 'MintAuth in your code' },
			{ id: 'own-form', title: 'Your own sign-in form' },
			{ id: 'manage', title: 'Managing customers' },
		],
	},
	{
		href: '/widgets',
		title: 'Widgets',
		name: 'Site widgets',
		description: 'Ready-made pieces for your own site — sign-in, a cart, checkout and order history — added with one script and styled to match.',
		icon: Puzzle,
		group: 'Go live',
		topics: [
			{ id: 'add-widget', title: 'Add a widget' },
			{ id: 'add-mint', title: 'Add MINT to your site' },
			{ id: 'look', title: 'The look' },
			{ id: 'login', title: 'Login & account' },
			{ id: 'login-customers', title: 'Your customer model' },
			{ id: 'login-roles', title: 'Customer roles' },
			{ id: 'login-role-logins', title: 'A login per customer role' },
			{ id: 'login-reset', title: 'Forgot password' },
			{ id: 'shop', title: 'Shop' },
			{ id: 'cart', title: 'Cart' },
			{ id: 'checkout', title: 'Checkout' },
			{ id: 'thanks', title: 'Thank-you page' },
			{ id: 'orders', title: 'My orders' },
			{ id: 'mint-js', title: 'Mint in your own code' },
		],
	},
	{
		href: '/store',
		title: 'Your store',
		name: 'E-commerce: your store',
		description: 'A store project set up by a short wizard: products and variants, stock per outlet, orders, a POS, returns and refunds, your own couriers — and what you can change after.',
		icon: Storefront,
		group: 'Go live',
		topics: [
			{ id: 'store-setup', title: 'Setting up your store' },
			{ id: 'store-outlets', title: 'Outlets' },
			{ id: 'store-products', title: 'Products and variations' },
			{ id: 'store-categories', title: 'Categories' },
			{ id: 'store-collections', title: 'Collections' },
			{ id: 'store-discounts', title: 'Discounts' },
			{ id: 'store-payments', title: 'How customers pay' },
			{ id: 'store-returns', title: 'Returns and refunds' },
			{ id: 'store-pos', title: 'The POS' },
			{ id: 'store-orders', title: 'Orders' },
			{ id: 'store-returns-page', title: 'Returns' },
			{ id: 'store-couriers', title: 'Your courier accounts' },
			{ id: 'store-send-to-courier', title: 'Sending an order to a courier' },
			{ id: 'store-deliveries', title: 'Deliveries' },
			{ id: 'store-buyer-check', title: 'Checking a buyer' },
			{ id: 'store-buyer-lookup', title: 'Check a buyer' },
			{ id: 'store-search', title: 'Search on your website' },
			{ id: 'store-search-settings', title: 'Search settings' },
			{ id: 'store-search-words', title: 'Words and redirects' },
			{ id: 'store-search-recover', title: 'When nothing matches' },
			{ id: 'store-search-events', title: 'What shoppers did' },
			{ id: 'store-search-index', title: 'The search index' },
			{ id: 'store-settings', title: 'Store settings' },
		],
	},
	{
		href: '/payments',
		title: 'Payments',
		name: 'Payments',
		description: 'Take payments on your own site with your own Stripe, SSLCommerz or bKash account: checkout priced by the server, orders paid only when the provider confirms.',
		icon: CreditCard,
		group: 'Go live',
		topics: [
			{ id: 'payments', title: 'How payments work' },
			{ id: 'stripe', title: 'Connecting Stripe' },
			{ id: 'sslcommerz', title: 'Connecting SSLCommerz' },
			{ id: 'bkash', title: 'Connecting bKash' },
			{ id: 'return-pages', title: 'After paying' },
			{ id: 'test-payment', title: 'A test payment' },
			{ id: 'payments-list', title: 'The payments list' },
		],
	},
	{
		href: '/websites',
		title: 'Websites',
		name: 'Website projects',
		description: 'Site setup, pages, per-page SEO and content blocks — and rendering them on your site in two calls.',
		icon: Globe,
		group: 'Go live',
		topics: [
			{ id: 'kit', title: 'The website kit' },
			{ id: 'build-a-page', title: 'Building a page' },
			{ id: 'site-api', title: 'The site API' },
			{ id: 'render', title: 'Rendering your site' },
		],
	},
	{
		href: '/seo-connect',
		title: 'Mint SEO',
		name: 'Connect your site to Mint SEO',
		description: 'Add your address, choose the snippet or the Cloudflare Worker, prove it’s yours and test — then manage each page’s SEO.',
		icon: Plug,
		group: 'Go live',
		topics: [
			{ id: 'address', title: 'Your site’s address' },
			{ id: 'choose-a-way', title: 'Choose a way to connect' },
			{ id: 'ownership', title: 'Prove the site is yours' },
			{ id: 'test', title: 'Test the connection' },
		],
	},
	{
		href: '/site-builder',
		title: 'Site builder',
		name: 'The site builder',
		description: 'Build your website visually from ready-made blocks, then publish every change in one go — and go back to any earlier version.',
		icon: PaintBrush,
		group: 'Go live',
		topics: [
			{ id: 'start', title: 'What the site builder is' },
			{ id: 'pages', title: 'Pages' },
			{ id: 'canvas', title: 'The canvas' },
			{ id: 'props', title: 'A block’s settings' },
			{ id: 'style', title: 'Styling a block' },
			{ id: 'presets', title: 'Ready-made sections' },
			{ id: 'design', title: 'Theme, colours and fonts' },
			{ id: 'themes', title: 'The themes' },
			{ id: 'sections', title: 'Saved sections' },
			{ id: 'blocks', title: 'Every block' },
			{ id: 'publish', title: 'Publishing' },
		],
	},
	{
		href: '/analytics',
		title: 'Analytics',
		name: 'Analytics',
		description: 'Count visits to your website without cookies: where they came from, who each visitor is and every page they visited, clicks and your own events.',
		icon: Chart,
		group: 'Go live',
		topics: [
			{ id: 'install', title: 'Adding the tracker' },
			{ id: 'reports', title: 'The Analytics page' },
			{ id: 'traffic-sources', title: 'Where visits come from' },
			{ id: 'visitors', title: 'Visitors' },
			{ id: 'journey', title: 'A visitor’s journey' },
			{ id: 'events', title: 'Clicks and events' },
			{ id: 'identify', title: 'Knowing who a visitor is' },
			{ id: 'privacy', title: 'Privacy' },
		],
	},
	{
		href: '/faq',
		title: 'FAQ',
		name: 'Questions & troubleshooting',
		description: 'Quick answers to what people ask most, and what to do when something doesn’t work.',
		icon: Lifebuoy,
		group: 'Help',
		topics: [
			{ id: 'account', title: 'Signing in' },
			{ id: 'team', title: 'Teammates and access' },
			{ id: 'building', title: 'Building' },
			{ id: 'live', title: 'Your site and API' },
		],
	},
];

/** The home page's groups, in order, each with its colour. */
export const GROUPS: { name: string; tone: Tone }[] = [
	{ name: 'Start here', tone: 'emerald' },
	{ name: 'Organization & projects', tone: 'sky' },
	{ name: 'Build', tone: 'violet' },
	{ name: 'Everyday work', tone: 'amber' },
	{ name: 'Go live', tone: 'cyan' },
	{ name: 'Help', tone: 'rose' },
];

export const groupTone = (group: string): Tone => GROUPS.find(g => g.name === group)?.tone || 'emerald';

/** The guides linked from the header — the rest are a click away on the home page and in search. */
const IN_HEADER = ['/getting-started', '/projects', '/models', '/records', '/public-api', '/websites'];
export const HEADER_GUIDES = GUIDES.filter(g => IN_HEADER.includes(g.href));

/** The guide at `href`. */
export const guide = (href: string) => GUIDES.find(g => g.href === href);

/** Whether `href` is a page of this site (a guide or the home page) rather than a screen in the app. */
export const isGuidePath = (href: string) => {
	const path = href.split('#')[0].split('?')[0];
	return path === '/' || GUIDES.some(g => g.href === path);
};
