import Guide from '@/components/docs/Guide';
import { A, C, List, Note, P, Section, Terms } from '@/components/docs/prose';
import { APP_URL } from '@/lib/config';
import { guideMeta } from '@/lib/seo';

export const metadata = guideMeta('/projects');

/** Projects: kinds, creating, switching, editing, archiving and deleting. `projects` is a GuideLink target. */

const SECTIONS = [
	{ id: 'projects', title: 'What a project is' },
	{ id: 'kinds', title: 'Apps, websites and APIs' },
	{ id: 'api', title: 'API projects' },
	{ id: 'create', title: 'Creating a project' },
	{ id: 'get-started', title: 'Getting started' },
	{ id: 'history', title: 'History' },
	{ id: 'switching', title: 'Switching projects' },
	{ id: 'edit', title: 'Editing a project' },
	{ id: 'project-settings', title: 'Project settings and business details' },
	{ id: 'project-comments', title: 'Comments and @mentions' },
	{ id: 'media-library', title: 'Media library' },
	{ id: 'address', title: 'Its public address and key' },
	{ id: 'archive', title: 'Archiving and deleting' },
	{ id: 'faq', title: 'Troubleshooting' },
];

const Projects = () => (
	<Guide
		href='/projects'
		sections={SECTIONS}
		open={{ href: '/projects', label: 'Open Projects' }}>
		<Section
			id='projects'
			title='What a project is'
			lead='A workspace of its own inside your organization.'>
			<P>
				Each project has its own models and records, pages, sidebar, dashboard, media, AI keys, public API, customers and —
				for a website — analytics. Nothing in one project shows in another, so a client’s website and your internal CRM can sit
				side by side without touching.
			</P>
			<P>
				Each member opens every project, or only the ones chosen for them when they were invited (or later, on{' '}
				<A href='/organization#project-access'>Members</A>). Projects someone can’t open don’t show for them at all.
			</P>
		</Section>

		<Section
			id='kinds'
			title='Apps, websites and APIs'
			lead='Picked when you create a project; it can’t change later.'>
			<Terms
				head={['Kind', 'Starts with']}
				rows={[
					[
						'App',
						'An empty sidebar section and dashboard. Build whatever you need: a CRM, bookings, inventory, an internal tool, the back end of a mobile app.',
					],
					[
						'Website',
						<>
							The <A href='/websites#kit'>website kit</A> — site settings, pages, SEO and content blocks, already
							readable by your site — plus a site API and <A href='/analytics'>analytics</A>.
						</>,
					],
					[
						'API',
						<>
							An empty start, like an app, but laid out as a back end for your own app or site: its{' '}
							<A href='/projects#api'>API</A> leads the sidebar and its dashboard.
						</>,
					],
				]}
			/>
			<P>All three get the same builders, public API, webhooks and customer sign-in. A website just starts further along.</P>
		</Section>

		<Section
			id='api'
			title='API projects'
			lead='For when the project is the back end of something you build yourself — a mobile app, a booking site, a partner integration.'>
			<P>
				An API project has the same models and records as an app; what changes is what it puts first. Its sidebar starts with{' '}
				<strong>API</strong>: <A href='/public-api'>Public API</A> (which models are open, and the reference with
				example requests), <A href='/public-api#webhooks'>Webhooks</A> and{' '}
				<A href='/customers'>Customers</A>. Its dashboard opens on the API itself:
			</P>
			<List
				items={[
					<>
						The <strong>base address</strong> your app calls, to copy.
					</>,
					<>The endpoints that are on, with their methods, and which need a signed-in customer.</>,
					<>Calls in the last 24 hours and how many failed, and the 20 latest calls (kept a week — method, path, answer, never what was sent).</>,
					<>How many webhooks are on, and their latest deliveries.</>,
				]}
			/>
			<P>
				Widgets from the <A href='/dashboard'>dashboard builder</A> go underneath. An API template starts the project
				with its models, endpoints and webhooks already set up.
			</P>
		</Section>

		<Section
			id='create'
			title='Creating a project'
			lead='Needs the Create projects permission (Members have it).'>
			<P>
				On <A href={`${APP_URL}/projects`}>Projects</A> press <strong>New project</strong>. It opens a page of four steps; the
				bar at the top shows where you are, and you can click a step you’ve done to go back to it.
			</P>
			<List
				ordered
				items={[
					<>
						<strong>Kind</strong> — App, Website, Store, Mint SEO or Mint Accounting.
					</>,
					<>
						<strong>Name &amp; address</strong> — the name, and the project’s own address{' '}
						<C>&lt;address&gt;.mintapp.dev</C>. The address follows the name until you change it. It’s checked as you type; if
						another project has it, a free one is offered (<C>acme-2</C>). More in <A href='#project-address'>its own address</A>.
					</>,
					<>
						<strong>Options</strong> — start from blank or a template, a website’s <strong>domains</strong> (only visits from
						them count in analytics), its <A href='#media-library'>media library</A> and a description. All can change later.
					</>,
					<>
						<strong>Review</strong> — check it and press <strong>Create project</strong>. It opens straight away.
					</>,
				]}
			/>
			<span id='project-address' />
			<P>
				<strong>Its own address.</strong> Each project has its own sign-in page at <C>https://&lt;address&gt;.mintapp.dev</C>{' '}
				— <C>thinkcrypt-website.mintapp.dev</C>. Share it with the people you’ve added on{' '}
				<A href={`${APP_URL}/panel-admins`}>Panel users</A>: only that project’s logins sign in there, and each address keeps
				its own sign-in, so being signed in to one project doesn’t sign you in to another. Addresses use 3–63 letters, digits
				and single hyphens; a few names (<C>admin</C>, <C>app</C>, <C>docs</C>…) are kept for MINT. Every kind of project has
				one — a store’s address opens its commerce panel, a Mint SEO or Mint Accounting project’s opens that app.
			</P>
			<P>
				<strong>Changing it.</strong> In <A href='#project-settings'>Project settings</A> → <strong>Addresses</strong>, press{' '}
				<strong>Change address</strong>. The same name also makes the project’s addresses in this panel (
				<C>/&lt;address&gt;/…</C>), so both move together. You can change it <strong>once a month</strong> (every 30 days);
				the panel shows when the next change is allowed. Old links keep working: the old <C>.mintapp.dev</C> address and old
				panel links lead to the new one, and payment providers can still reach the project. No other project can ever take
				an old address. Panel users sign in again at the new address. Update the address anywhere you’ve shared it.
			</P>
		</Section>

		<Section
			id='get-started'
			title='Getting started'
			lead='A new project opens on its Get started page.'>
			<List
				items={[
					<>
						<strong>An app</strong> — start from a template (a CRM, finance, inventory, clients & invoices and more), build
						your first model step by step, or <A href='/connect-ai'>describe it to your AI</A>.
					</>,
					<>
						<strong>A website</strong> — start from a website template, or set it up yourself in three steps: its name, logo,
						favicon and colour; its home page (headline, introduction, a button and the search description); and, if you know
						them, its domain and Google Analytics ID. Then build the rest yourself, or{' '}
						<A href='/websites#ai-site'>with your AI</A>.
					</>,
					<>
						<strong>An API</strong> — start from an API template when there is one, or build your models as for an app.
					</>,
				]}
			/>
			<P>
				Every template — app, API or website — works the same way. It asks a few questions first (your business name, say)
				and can add sample records to try it with. Then it builds the whole thing in the background, usually within a minute:
				models, pages, sidebar, dashboard, roles and sample records. You can leave the page while it works. Everything it
				makes is ordinary and changes like anything you built yourself. A template only goes into a new project, once. You
				can pick one in New project already. More in <A href='/templates'>Starting from a template</A>.
			</P>
			<P>
				Every step can be skipped. Come back any time from the dashboard (<em>Get started</em>) or at{' '}
				<C>/&lt;project&gt;/get-started</C>. Setting a project up needs the Build permission.
			</P>
		</Section>

		<Section
			id='history'
			title='History'
			lead='Activity → History: everything done in the project, newest first.'>
			<P>
				Every record created, changed or deleted — who did it, when, and for a change each field’s before and after — and
				the project’s building: models built, changed or deleted, features and templates, the public API switched on or off,
				the site setup changed. Filter by kind, by what was done, by person and by date, or search for a name or code.{' '}
				<em>Open</em> goes to the record, unless it was deleted.
			</P>
			<P>
				A record’s own history is on its page, in the <strong>History</strong> tab. Anyone whose role has{' '}
				<em>Records: View</em> can read the History; nobody can change it.
			</P>
		</Section>

		<Section
			id='switching'
			title='Switching projects'
			lead='The address says which project you’re in.'>
			<P>
				Inside a project every address starts with its public name: <C>/acme-store</C> is its dashboard,{' '}
				<C>/acme-store/clients</C> its Clients table, <C>/acme-store/clients/…</C> one client, and{' '}
				<C>/acme-store/model-builder</C> its models. Bookmark or share any of them — they open in that project. Organization
				pages (<A href={`${APP_URL}/projects`}>Projects</A>, Members, Roles, Settings) have no project in the address.
			</P>
			<P>
				Open another project from the switcher at the top right, or from its card on <A href={`${APP_URL}/projects`}>Projects</A>. Each tab
				keeps its own project, so two projects can be open side by side. <strong>Dashboard</strong> on the home page takes you
				back to the project you worked in last.
			</P>
			<P>
				<strong>Finding one.</strong> On <A href={`${APP_URL}/projects`}>Projects</A>, the search box beside the kinds narrows
				the cards by name, address, description or domain (Enter opens the only match). The navbar search (the magnifier, or{' '}
				<C>⌘K</C>) finds projects too: on the organization’s pages it lists them first — every one before you type — and
				inside a project it lists the others once you type. Projects in your other organizations show with their
				organization’s name; opening one switches you there.
			</P>
			<P>
				<span id='pinning' />
				<strong>Pinning one.</strong> <strong>Pin to top</strong> in a card’s menu (⋯) moves the project into{' '}
				<strong>Pinned</strong>, above all the others — the one you pinned last comes first. <strong>Unpin</strong> puts it
				back. Pins are yours alone: everyone in the organization keeps their own, and anyone who can open a project can pin
				it.
			</P>
		</Section>

		<Section
			id='edit'
			title='Editing a project'
			lead='The ⋯ menu on its card. Needs Manage projects.'>
			<P>
				<strong>Edit…</strong> changes the name, description, media library and, for a website, its domains.
			</P>
		</Section>

		<Section
			id='project-settings'
			title='Project settings and business details'
			lead='Project → Settings in the sidebar, inside the project — for the people who can manage it (Manage projects, or Full access in the project).'>
			<P>
				<strong>About this project</strong> sums it up: its kind, its public API address and project key (each with a copy
				button), how many people open it (a link to <A href='/organization#project-people'>Project → Members</A>), its models,
				which media library it uses, the template it was built from, and who made it and when.
			</P>
			<P>
				<strong>Addresses</strong> shows where the project opens: its <strong>panel</strong>,{' '}
				<C>https://&lt;address&gt;.mintapp.dev</C>, where its panel users sign in (copy it, or <strong>Open</strong> it), and its
				address in this <strong>tenant panel</strong>. <strong>Change address</strong> picks a new one, at most once a month —
				see <A href='#project-address'>its own address</A>. Addresses it had before are listed; they still lead here.
			</P>
			<P>
				Below that, the project’s name and description, and its <strong>business details</strong>: logo, business name, address, phone,
				email, website and tax / VAT / BIN number. Its invoices, bills and receipts print these (see{' '}
				<A href='/pdf-templates'>PDF templates</A>). <strong>Upload logo</strong> picks one from the media library, uploads a
				new one or takes a link.
			</P>
			<P>
				A new project starts with the organization’s business details; from then on they’re the project’s own, so two
				projects can print different addresses. The PDF designer’s Business details change the same ones.
			</P>
		</Section>

		<Section
			id='project-comments'
			title='Comments and @mentions'
			lead='Talk about a record on its own page — the Comments tab, next to History.'>
			<P>
				Open any record and go to <strong>Comments</strong>. Everyone who can see the record reads the thread and can add to it.
				You edit or delete your own comments; people with Manage projects can delete anyone’s.
			</P>
			<P>
				Type <C>@</C> to mention someone: pick them from the list and they get a notification that opens the record’s Comments
				tab. Who you can mention follows who can see the record:
			</P>
			<Terms
				head={['The record is', 'You can mention']}
				rows={[
					['Public, or on a page without per-record access', 'Anyone in the project whose role can view this page.'],
					['Private', 'Only its owner and the people it’s shared with. Everyone else shows greyed out, and picking them says why.'],
					['Only me', 'No one — nobody else can see it.'],
				]}
			/>
			<P>
				<span id='comment-replies' />
				To answer a comment, click <strong>Reply</strong> under it. Replies sit indented under the comment they answer, the
				latest two showing and the rest behind <strong>View earlier replies</strong>. Replying to a reply adds to the same
				thread and starts with <C>@</C> and their name, so they’re told. Whoever wrote the first comment, and everyone who replied
				since, gets a notification for each new reply, as long as they can still see the record. The notification opens the
				thread at that reply. Deleting a comment deletes its replies too.
			</P>
			<P>
				Web addresses in a comment (<C>https://…</C> or <C>www.…</C>) become links that open in a new tab.
			</P>
			<P>
				Each page has its own switches: <strong>Build → Pages</strong>, open the page, <strong>Fields &amp; rules</strong> →{' '}
				<strong>Comments and mentions</strong>, then Publish. Deals can take comments while Products don’t. With comments off,
				the comments already written stay readable; with mentions off, comments still work without the @ list.
			</P>
		</Section>

		<Section
			id='media-library'
			title='Media library'
			lead='Where a project’s images and files live — chosen per project.'>
			<Terms
				head={['Choice', 'Means']}
				rows={[
					['This project only', 'Its own library, apart from every other project. The default.'],
					[
						'Shared with the organization',
						'One library for every project that chooses it — your logo and brand images uploaded once, used by the shop and the website alike.',
					],
				]}
			/>
			<P>
				Switching later moves nothing: files stay in the library they were uploaded to, and switching back shows them again.
				Deleting a project deletes its own library, never the shared one. Either way the media is your organization’s alone.
			</P>
		</Section>

		<Section
			id='address'
			title='Its public address and key'
			lead='Every project has a short public name for its pages in MINT, and a project key that names it on its API.'>
			<P>
				The name is made from your organization’s and the project’s names when you create it — <C>acme-store</C> for the
				“Store” project of Acme — and doesn’t change when you rename either. Your site and the snippets name the project by its{' '}
				<A href='/public-api#api-project-key'>project key</A> instead (API → Keys):
			</P>
			<Terms
				head={['Where', 'Looks like']}
				rows={[
					['The project’s pages in MINT', <C key='p'>/acme-store/products</C>],
					['The public API', <C key='a'>/public/api/products?apiKey=mint_pk_…</C>],
					['The sign-in widget', <C key='w'>data-key="mint_pk_…"</C>],
					['The analytics tracker', <C key='t'>data-key="mint_pk_…"</C>],
				]}
			/>
			<P>
				The <A href={`${APP_URL}/public-api`}>Public API</A> page shows the full addresses for the open project, ready to copy.
			</P>
		</Section>

		<Section
			id='archive'
			title='Archiving and deleting'>
			<P>
				<strong>Archive</strong> (card menu) puts a project away without losing anything: it disappears from the switcher, its
				public API and widget stop answering, and AI keys can’t build in it. <strong>Show archived</strong> on Projects lists
				it again, and <strong>Restore</strong> brings it back exactly as it was.
			</P>
			<P>
				<strong>Delete…</strong> removes a project for good. A project without models can be deleted by anyone with Manage
				projects. Once it has models, only the organization’s owner can delete it, by typing its name to confirm.
			</P>
			<Note tone='warn'>
				Deleting a project deletes its models, every record in them, its pages, sidebar, dashboard, files, customers, analytics
				and AI keys. It can’t be undone — archive instead if you might want it back.
			</Note>
		</Section>

		<Section
			id='faq'
			title='Troubleshooting'>
			<Terms
				head={['Symptom', 'Why, and what to do']}
				rows={[
					['There’s no New project button', 'Your role lacks Create projects.'],
					['There’s no ⋯ menu on the cards', 'Your role lacks Manage projects.'],
					['Delete… is missing', 'The project has models, and only the owner can delete it. Archive it instead.'],
					['The panel jumped to Projects', 'The project you had open was archived or deleted, or you no longer have access to it.'],
					['A project a teammate mentions isn’t listed', 'It isn’t among your projects. Ask someone who manages members.'],
					['My site gets 404 everywhere', 'The project is archived. Restore it.'],
				]}
			/>
		</Section>
	</Guide>
);

export default Projects;
