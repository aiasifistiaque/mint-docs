import Guide from '@/components/docs/Guide';
import { A, C, List, Note, P, Section } from '@/components/docs/prose';
import { guideMeta } from '@/lib/seo';

export const metadata = guideMeta('/seo-connect');

/**
 * Mint SEO: connecting a site you already have (backend docs/seo-panel). The ids are the #anchors the mint-seo app's
 * "How this works ↗" links use (guide('address' | 'choose-a-way' | 'ownership' | 'test'), and Connect Cloudflare's 'cloudflare-dns' |
 * 'cloudflare-token' | 'cloudflare-paste' | 'cloudflare-install' | 'cloudflare-installed' | 'cloudflare-manage', and Connect Vercel's
 * 'vercel-token' | 'vercel-paste' | 'vercel-install' | 'vercel-installed' | 'vercel-snippet' | 'vercel-manage') and the MINT panel's
 * GuideLinks (mint-seo, seo-logins, seo-demo) — keep them in step.
 */

const SECTIONS = [
	{ id: 'seo-connect', title: 'What Mint SEO does' },
	{ id: 'mint-seo', title: 'Make an SEO project' },
	{ id: 'seo-logins', title: 'Logins for Mint SEO' },
	{ id: 'seo-demo', title: 'A demo link' },
	{ id: 'address', title: 'Your site’s address' },
	{ id: 'choose-a-way', title: 'Choose a way to connect' },
	{ id: 'cloudflare-dns', title: 'Cloudflare: your site on Cloudflare' },
	{ id: 'cloudflare-token', title: 'Cloudflare: a token for Mint' },
	{ id: 'cloudflare-install', title: 'Cloudflare: Mint installs its Worker' },
	{ id: 'vercel-token', title: 'Vercel: a token for Mint' },
	{ id: 'vercel-install', title: 'Vercel: Mint adds its rules' },
	{ id: 'vercel-snippet', title: 'Vercel: the snippet' },
	{ id: 'ownership', title: 'Prove the site is yours' },
	{ id: 'test', title: 'Test the connection' },
	{ id: 'after', title: 'After you start' },
	{ id: 'cloudflare-manage', title: 'Updating or removing the Worker' },
	{ id: 'vercel-manage', title: 'Syncing or removing Vercel rules' },
	{ id: 'disconnect', title: 'Pausing and disconnecting' },
	{ id: 'faq', title: 'Troubleshooting' },
];

const SeoConnect = () => (
	<Guide
		href='/seo-connect'
		sections={SECTIONS}>
		<Section
			id='seo-connect'
			title='What Mint SEO does'
			lead='Set each page’s title, description and share image in one place, and see who visits — on the site you already have.'>
			<P>
				You don’t rebuild anything. Mint adds your SEO to your pages as they are served and counts visits. Your site keeps running as it
				is the whole time; if Mint is ever slow or down, your pages load untouched.
			</P>
		</Section>

		<Section
			id='mint-seo'
			title='Make an SEO project'>
			<P>
				In the MINT panel, open Projects → <strong>New project</strong>, pick <strong>Website</strong>, and under{' '}
				<strong>The site</strong> choose <strong>SEO for a site I already have</strong>. There are no templates or domains to fill in —
				your site’s address is asked for later, when it’s connected. The project opens on its logins page.
			</P>
		</Section>

		<Section
			id='seo-logins'
			title='Logins for Mint SEO'>
			<P>
				The people who look after the site sign in at <A href='https://seo.tcrypt.site'>seo.tcrypt.site</A> with a username and a
				password you make under the project’s <strong>SEO logins</strong>. One login opens one site. There are no roles to set up, just
				two kinds:
			</P>
			<List
				items={[
					<>
						<strong>SEO admin</strong> — pages, SEO, link previews, redirects, tracking, analytics and the site’s connection.
					</>,
					<>
						<strong>Super admin</strong> — all of that, and they can add, switch off and remove the other SEO logins themselves.
					</>,
				]}
			/>
			<Note>Make the first login a super admin; they can take it from there.</Note>
		</Section>

		<Section
			id='seo-demo'
			title='A demo link'>
			<P>
				Under <strong>Demo login</strong>, <strong>Make a demo login</strong> gives one link that opens Mint SEO signed in for an hour,
				no password — for showing the work on your website. Visitors see Home, Pages &amp; SEO, Defaults, Link previews, Media,
				Analytics and Connection, but they can’t change anything: saving, connecting, checking and disconnecting are off for them. Make
				a new link, switch it off or remove it from the same card.
			</P>
		</Section>

		<Section
			id='address'
			title='Your site’s address'>
			<P>
				Type your site’s address (for example <C>https://www.acme.com</C>). Mint looks at the page and tells you what it found: the
				platform (WordPress, Shopify, Webflow, Next.js…), whether it sits behind Cloudflare, the SEO it has now, and whether Mint’s
				snippet or Worker is already there. It then suggests the easiest way to connect.
			</P>
		</Section>

		<Section
			id='choose-a-way'
			title='Choose a way to connect'>
			<List
				items={[
					<>
						<strong>Snippet</strong> — paste one line in your site’s <C>&lt;head&gt;</C>. Works anywhere you can edit the head. Google
						reads the result; link previews on WhatsApp, Facebook and LinkedIn read the page’s own HTML.
					</>,
					<>
						<strong>Cloudflare Worker</strong> — if your domain is on Cloudflare, give Mint a Cloudflare token and Mint installs its
						Worker in your account for you. It puts your SEO in the HTML itself, so link previews show it too, and it can serve
						robots.txt and sitemap.xml from Mint.
					</>,
					<>
						<strong>Vercel</strong> — if your site runs on Vercel, give Mint a Vercel token and Mint adds a few routing rules to your
						project: no DNS change, no redeploy. Link previews show your SEO, redirects, robots.txt and sitemap.xml come from Mint, and
						the snippet loads from your own domain. Vercel can’t change a page’s HTML, so you still add the snippet for visits and Google.
					</>,
				]}
			/>
			<Note>Only pages you add under Pages &amp; SEO are Mint’s. Every other page keeps the SEO it has.</Note>
		</Section>

		<Section
			id='cloudflare-dns'
			title='Cloudflare: your site on Cloudflare'>
			<P>
				Add your site to a Cloudflare account (the free plan is enough) and change the nameservers at your registrar to the two
				Cloudflare gives you. In Cloudflare → DNS, make the website’s records <strong>proxied</strong> (orange cloud), and set SSL/TLS
				to <strong>Full (strict)</strong>. The setup page ticks both off as it sees them — press <strong>Check again</strong> after a
				change; nameservers can take a few hours to move.
			</P>
		</Section>

		<Section
			id='cloudflare-token'
			title='Cloudflare: a token for Mint'>
			<P>
				Mint installs its Worker in your own Cloudflare account, so it needs a token from you. Press{' '}
				<strong>Make the token for me</strong>: Cloudflare opens with the three permissions already ticked —{' '}
				<strong>Workers Scripts: Edit</strong>, <strong>Workers Routes: Edit</strong> and <strong>Zone: Read</strong>. Under{' '}
				<strong>Zone Resources</strong> pick your site (or All zones), then <strong>Continue to summary</strong> →{' '}
				<strong>Create Token</strong>, and copy it. Cloudflare shows it once.
			</P>
			<Note>
				The token can only manage Workers and read your zones — it can’t change DNS, SSL or anything else. Mint keeps it locked
				(encrypted) and never shows it again. You can delete it in Cloudflare any time; Mint then can’t update the Worker until you
				connect again.
			</Note>
		</Section>

		<Section
			id='cloudflare-install'
			title='Cloudflare: Mint installs its Worker'>
			<P id='cloudflare-paste'>
				Paste the token and press <strong>Check token</strong>. Mint shows what it opens — the Cloudflare account, your site, and the
				routes it will add (<C>your-site.com/*</C> and <C>www.your-site.com/*</C>) — and changes nothing yet. If one of those routes
				already runs a Worker of your own, Mint says so: a page runs one Worker, so you choose <strong>Replace it</strong> to use
				Mint’s. Your Worker stays in your account, and gets the route back if you remove Mint later.
			</P>
			<P id='cloudflare-installed'>
				<strong>Install Mint’s Worker</strong> uploads it with your site’s key, adds the routes set to fail open (your site stays up
				if the Worker can’t run) and opens your site through it. If your site answers worse through the Worker than without it, Mint
				takes the routes off again and tells you why — your site is as it was. When it’s in, the step shows the account, Worker,
				routes and the last check.
			</P>
		</Section>

		<Section
			id='vercel-token'
			title='Vercel: a token for Mint'>
			<P>
				Mint adds its rules to your own Vercel project, so it needs a token from you. Press <strong>Open Vercel tokens</strong>, then{' '}
				<strong>Create Token</strong>: name it “Mint”, set <strong>Scope</strong> to the team your site is in, pick an expiry, and copy
				it. Vercel shows it once.
			</P>
			<Note>
				A Vercel token opens everything in its scope, so make one just for Mint. Mint only reads your projects and changes routing
				rules on the one project serving your site; it keeps the token locked (encrypted) and never shows it again. Delete it in Vercel
				any time — Mint then stops keeping its rules up to date until you connect again.
			</Note>
		</Section>

		<Section
			id='vercel-install'
			title='Vercel: Mint adds its rules'>
			<P id='vercel-paste'>
				Paste the token and press <strong>Check token</strong>. Mint finds the project that serves your domain and shows the team,
				project and domains, the rules it will add and how many rules of your own the project has — and changes nothing yet. If your
				project has rule changes that aren’t published, Mint asks you to publish or discard them in Vercel first; it never publishes
				your changes for you.
			</P>
			<P id='vercel-installed'>
				<strong>Add Mint’s rules</strong> puts Mint’s rules first in your project and keeps yours after them, exactly as they were, and
				publishes them as one version. Then it opens your site to check: if your site answers worse with the rules than without, Mint
				puts your old rules back and tells you why. The rules give:
			</P>
			<List
				items={[
					<>
						<C>/_mint/track.js</C> and <C>/_mint/api</C> on your own domain — the snippet loads from there, so ad blockers don’t stop it;
					</>,
					'your redirects from Redirects, and robots.txt / sitemap.xml when they’re switched on;',
					'link previews: Facebook, WhatsApp, LinkedIn, X and other preview bots get a page with your title, description and image for each page added under Pages & SEO. Google and people get your real page.',
				]}
			/>
			<P>
				Vercel allows a set number of rules per project. If yours and Mint’s don’t all fit, Mint leaves out link previews first, then
				redirects, and says what was left out.
			</P>
		</Section>

		<Section
			id='vercel-snippet'
			title='Vercel: the snippet'>
			<P>
				Vercel sends your pages as they are, so visits and the SEO Google reads still come from one line in your{' '}
				<C>&lt;head&gt;</C>. On the Vercel way it loads from your own domain:
			</P>
			<P>
				<C>{'<script src="/_mint/track.js" data-key="mint_pk_…" data-api="/_mint/api" data-seo defer></script>'}</C>
			</P>
			<P>The setup page shows it with your site’s key filled in — copy it from there.</P>
		</Section>

		<Section
			id='ownership'
			title='Prove the site is yours'>
			<P>Any one of these is enough:</P>
			<List
				items={[
					'a visit from your site reaches Mint (open your site in a browser after adding the snippet);',
					'the Worker or Mint’s Vercel rules answer on your site;',
					<>
						a DNS TXT record <C>_mint.your-domain.com</C> with the value shown on the setup page (<C>mint-verify=…</C>).
					</>,
				]}
			/>
			<P>
				Press <strong>Check</strong> to look again, then <strong>Start using Mint SEO</strong>.
			</P>
		</Section>

		<Section
			id='test'
			title='Test the connection'>
			<P>
				Enter a page of your site and Mint checks, step by step, that the snippet or Worker is there, that the page is added to Mint,
				and that the SEO shows in the HTML. Each line says what to fix. You can run it again any time from Connection.
			</P>
		</Section>

		<Section
			id='after'
			title='After you start'>
			<P>
				Home shows the connection and your visits. Use <strong>Pages &amp; SEO</strong> for each page, <strong>Defaults</strong> for what
				every page starts from, <strong>Link previews</strong>, <strong>Redirects</strong>, <strong>Tracking</strong> and{' '}
				<A href='/analytics'>Analytics</A>.
			</P>
		</Section>

		<Section
			id='needs-attention'
			title='When your site needs attention'>
			<P>
				Mint checks your site once a day. On the Cloudflare way it looks for its Worker in front of your pages — the Worker also checks
				in with Mint every time it fetches your settings. On the Vercel way it brings its rules up to date and looks for them on your
				site. With the snippet it looks for the snippet in your page, or for visits arriving
				in the last three days.
			</P>
			<P>
				If it can’t find Mint, the connection turns to <strong>Needs attention</strong>: a red banner shows on every page, and you and
				your team get an email and a notification saying what went wrong. Nothing is locked — keep editing. Fix the cause (put the
				snippet back, on the Cloudflare way connect Cloudflare again to put the route back, or on the Vercel way give Mint a new token), then press <strong>Check now</strong> on Connection. When the check
				passes the banner goes and everyone hears it’s fixed.
			</P>
		</Section>

		<Section
			id='cloudflare-manage'
			title='Updating or removing the Worker'>
			<P id='update-worker'>
				Connection shows the Worker Mint installed: account, version, routes and the last check. When Mint has a newer Worker it says
				so and shows <strong>Update</strong> — one press and Mint puts it in your account, with the same key and settings.{' '}
				<strong>Check</strong> looks at the routes in Cloudflare and opens your site through the Worker.
			</P>
			<P>
				<strong>Remove from Cloudflare</strong> deletes Mint’s Worker and its routes from your account (a route that was your own
				Worker’s goes back to it) and forgets the token. If you set the Worker up by hand before, give Mint a token on Connection and it
				installs the current one in its place.
			</P>
		</Section>

		<Section
			id='vercel-manage'
			title='Syncing or removing Vercel rules'>
			<P>
				Connection shows the rules Mint added: team, project, domains, how many rules and previews, and the last check. Mint keeps them
				in step by itself — when you change redirects or the robots / sitemap switches, and once a day.{' '}
				<strong>Sync now</strong> does it straight away; <strong>Check</strong> looks for the rules in Vercel and on your site.
			</P>
			<P>
				<strong>Remove from Vercel</strong> takes Mint’s rules out of your project (yours stay as they are) and forgets the token.
				Take the snippet out of your site too, as <C>/_mint</C> stops answering.
			</P>
		</Section>

		<Section
			id='disconnect'
			title='Pausing and disconnecting'>
			<P>
				On Connection, <strong>Pause Mint on my site</strong> makes the Worker pass every page through untouched (Cloudflare way) or
				takes Mint’s rules out of your Vercel project for now, leaving only a header that lets Mint’s daily check find the site (Vercel way) — handy to compare before and after. <strong>Disconnect this site</strong> does the same and closes the screens until you set the site
				up again. Everything you wrote stays saved. If you used the snippet, remove it from your head to stop it loading.
			</P>
		</Section>

		<Section
			id='faq'
			title='Troubleshooting'>
			<List
				items={[
					'“Not yet” on ownership — open your site in a browser first; DNS records can take a while to appear.',
					'A page keeps its old title — it isn’t added under Pages & SEO, or it isn’t Published.',
					'Link previews don’t change — Facebook, LinkedIn and WhatsApp keep what they saw; use their re-scrape tools, and use the Worker or the Vercel way so preview bots get your SEO.',
					'Vercel says your project has unpublished rule changes — publish or discard them in Vercel → Project → Settings → Routing, then try again.',
				]}
			/>
		</Section>
	</Guide>
);

export default SeoConnect;
