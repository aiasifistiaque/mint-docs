import Guide from '@/components/docs/Guide';
import { A, C, CodeBlock, List, Note, P, Section, Terms } from '@/components/docs/prose';
import { guideMeta } from '@/lib/seo';

export const metadata = guideMeta('/chatbot');

/** The AI chatbot (backend docs/chatbot): turning it on, the key, behaviour, knowledge, the demo chat, putting it on a site. Sections are GuideLink targets. */

const SECTIONS = [
	{ id: 'chatbot', title: 'What the chatbot is' },
	{ id: 'chatbot-key', title: 'AI and key' },
	{ id: 'chatbot-behaviour', title: 'How it behaves' },
	{ id: 'chatbot-bubble', title: 'The chat button' },
	{ id: 'chatbot-knowledge', title: 'What it knows' },
	{ id: 'hades-learn', title: 'Hades: learn from files and websites' },
	{ id: 'chatbot-try', title: 'Trying it' },
	{ id: 'chatbot-leads', title: 'Leads and your team' },
	{ id: 'chatbot-install', title: 'Putting it on your site' },
	{ id: 'chatbot-script', title: 'One line of script' },
	{ id: 'chatbot-cloudflare', title: 'Through Cloudflare' },
	{ id: 'chatbot-website', title: 'Your own chat box' },
	{ id: 'social-bot', title: 'Social bot: Messenger and Instagram' },
	{ id: 'social-bot-whatsapp', title: 'Social bot: WhatsApp' },
	{ id: 'social-bot-whatsapp-before', title: 'Before you connect WhatsApp' },
	{ id: 'social-bot-whatsapp-connect', title: 'Connect WhatsApp' },
	{ id: 'social-bot-whatsapp-own', title: 'WhatsApp with your own app' },
];

const Chatbot = () => (
	<Guide
		href='/chatbot'
		sections={SECTIONS}
		open={{ href: '/chatbot', label: 'Open Chatbot' }}>
		<Section
			id='chatbot'
			title='What the chatbot is'
			lead='AI → Chatbot, inside a project. For roles with Build or Manage projects.'>
			<P>
				The chatbot answers people on your website, Messenger, Instagram or WhatsApp. It answers only from what you give it:
				your articles, documents you upload and records from your own pages, like packages or products. When someone is
				interested, it asks for their name and a phone number or email and passes them to your team as a lead.
			</P>
			<P>
				It runs on <strong>Mint AI</strong>, Mint’s own AI, with no key to add. Or use <strong>your own AI key</strong> from Claude,
				ChatGPT or Gemini, so the answers are billed to your AI account.
			</P>
			<P>
				AI &amp; key, Behaviour, Knowledge, Voice and Install are tabs on the Chatbot page. In the Hades panel each one is a page
				of its own in the sidebar.
			</P>
			<Note>
				The chatbot is turned on per project by Mint. Until it is, the page says it isn’t on yet. Ask us to turn it on for
				your project.
			</Note>
		</Section>

		<Section
			id='chatbot-key'
			title='AI and key'
			lead='The AI & key tab.'>
			<Terms
				head={['Setting', 'What it does']}
				rows={[
					[<strong key='a'>Answer people</strong>, 'On: the bot answers. Off: messages are still saved, but nobody gets an answer. The demo chat works either way.'],
					[<strong key='b'>AI</strong>, 'Mint AI (Mint’s own, no key needed; the first answer after a quiet spell can take up to a minute, and it doesn’t save leads by itself yet), Claude (Anthropic), ChatGPT (OpenAI) or Gemini (Google).'],
					[<strong key='c'>Model</strong>, 'For Claude, pick from the list: faster models answer sooner and cost less. For the others, type any model name the provider has.'],
					[<strong key='d'>API key</strong>, 'Not needed for Mint AI. For the others, your key from that provider. It’s stored encrypted, and after saving only its last four characters are shown. Replace it or Remove it any time.'],
				]}
			/>
		</Section>

		<Section
			id='chatbot-behaviour'
			title='How it behaves'
			lead='The Behaviour tab.'>
			<List
				items={[
					<>
						<strong>Name and greeting</strong>: what it calls itself, and the first message a visitor sees.
					</>,
					<>
						<strong>Instructions</strong>: how it talks and what it does: tone, language, what to recommend, when to ask for a
						phone number. Facts go on Knowledge, not here.
					</>,
					<>
						<strong>When it can’t answer</strong>: sent when the AI is down, the key fails or the daily limit is reached.
					</>,
					<>
						<strong>Collect leads</strong>: the bot asks interested people for their details.
					</>,
					<>
						<strong>Pause after your team answers</strong>: when someone from your team writes in a chat, the bot stays quiet in
						that chat for this many hours.
					</>,
					<>
						<strong>Answers a day</strong>: a cap on what the key spends. After that, people get the fallback message.
					</>,
				]}
			/>
		</Section>

		<Section
			id='chatbot-bubble'
			title='The chat button'
			lead='Behaviour → Chat button on your website.'>
			<P>
				The round button the chat script draws in a corner of every page of your site (see{' '}
				<A href='#chatbot-script'>One line of script</A>). Choose:
			</P>
			<List
				items={[
					<>
						<strong>Colour</strong>: the button, the chat’s header and your visitor’s own messages. Text on it turns black or
						white by itself so it stays readable.
					</>,
					<>
						<strong>Corner</strong>: bottom right or bottom left.
					</>,
					<>
						<strong>Words on the button</strong>: for example <C>Chat with us</C>. Leave it empty for a round button.
					</>,
					<>
						<strong>Icon, Font and Corners</strong>: the picture on the button (a speech bubble, sparkle, headset, smile…), the
						typeface inside the chat, and how round the chat box, button, messages and fields are, from square to very round.
					</>,
					<>
						<strong>Opens by itself after</strong>: open the chat on its own after this many seconds, once per visitor. 0 keeps
						it closed until they click.
					</>,
				]}
			/>
			<P>
				Turn the button off and the script draws nothing; the Cloudflare Worker stops adding it too. The preview shows the
				button as it will look.
			</P>
		</Section>

		<Section
			id='chatbot-knowledge'
			title='What it knows'
			lead='The Knowledge tab. The bot sees changes within a few minutes.'>
			<List
				items={[
					<>
						<strong>Articles</strong>: on the Chatbot knowledge page: about the business, prices, policies, answers to common
						questions. An article with the topic <C>Rules for the bot</C> is an instruction it follows, not a fact it tells.
						Untick <C>Bot uses it</C> to hide an article without deleting it.
					</>,
					<>
						<strong>Upload a document</strong>: a PDF, Word (.docx), text, Markdown, CSV or HTML file, up to 10 MB. Its text
						becomes an article you can edit; the file itself isn’t kept. A scanned PDF has no text to read.
					</>,
					<>
						<strong>From your pages</strong>: add one of your project’s pages, like Packages or Products, and tick the fields
						the bot may read. Under <strong>Which records</strong>, choose <C>Every record</C> (up to the number you set,
						newest first), <C>Only the ones I pick</C>, or <C>All but the ones I pick</C> to keep a client, a project or one
						record out of what the bot knows. Find records by typing in the list. Records marked inactive are always left out,
						and password, file and image fields are never offered.
					</>,
					<>
						<strong>Websites it reads</strong>: type a website’s address, like <C>www.example.com</C>, and click{' '}
						<strong>Add website</strong>. The bot reads every page in the site’s sitemap, word for word, and reads them again
						every 6 hours. Up to 10 websites and 80 pages each. If a page and your articles disagree, the bot goes by the articles.
					</>,
				]}
			/>
			<P>
				<strong>See what the bot knows</strong> shows the exact text the bot reads, as it is saved now. A very large knowledge
				base is trimmed to fit, and the dialog says so.
			</P>
		</Section>

		<Section
			id='hades-learn'
			title='Hades: learn from files and websites'
			lead='In the Hades panel, at the top of the Knowledge tab.'>
			<P>
				Hades reads a file or a website, then writes articles, questions with answers, and facts from it. He answers
				customers from those. Reading is free. Writing takes credits.
			</P>
			<List
				items={[
					<>
						<strong>Files</strong>: PDF, Word, Excel, CSV, JSON, text or an image, up to 20 MB each and 50 files in all.
						Scans and photos are read too. Open the file and check <strong>What was read</strong>, then click{' '}
						<strong>Generate knowledge</strong>.
					</>,
					<>
						<strong>Websites</strong>: type the address and click <strong>Read website</strong>. Up to 10 websites, 1,000 pages
						each. Pages the site’s robots.txt closes to robots are left out.
					</>,
				]}
			/>
			<P id='hades-learn-website'>
				<strong>Choosing pages.</strong> Tick whole pages, folders or single sections of a page, then click{' '}
				<strong>Generate knowledge</strong>. When the website changes, click <strong>Read again</strong>, then{' '}
				<strong>Update knowledge</strong>. Only pages that changed are written again.
			</P>
			<P id='hades-learn-credits'>
				<strong>Credits.</strong> Before anything is written you see about how many credits it takes, for three ways to write:
				Standard, Better writing and Most careful. You pay for what it really takes. If it fails, it takes nothing. If you stop
				it, you pay for what was written. It takes credits even when Hades chats on your own AI key. The credits in your plan
				and what’s left are on the Knowledge page and under <strong>Billing</strong>.
			</P>
			<P id='hades-usage'>
				<strong>Usage.</strong> In the Hades panel, open the menu under your initials: <strong>Usage</strong> shows the credits
				left. Click it for what used them in the last 30 days, day by day and by channel, and today’s answers and voice minutes
				against their limits. Everyone whose role can set Hades up sees it. Credits belong to the organization, so all its Hades
				use the same ones.
			</P>
			<P id='hades-learn-check'>
				<strong>Checking what he learned.</strong> An entry with a number that isn’t in the text is marked, and Hades doesn’t use
				it until you click <strong>It’s correct</strong>. Delete an entry you don’t want. Switch off{' '}
				<strong>Hades answers from this</strong> to keep what he learned without using it.
			</P>
		</Section>

		<Section
			id='chatbot-try'
			title='Trying it'
			lead='The Try it chat, beside the settings.'>
			<P>
				Ask what a visitor would ask. The demo chat answers with the settings as they are on the page, <em>before</em> you
				save, so you can change the instructions or the model and try again straight away. Nothing is saved: no conversation
				and no lead. When the bot would have saved a lead, it shows under the answer. A wrong key or an unknown model shows
				the provider’s reason in red.
			</P>
		</Section>

		<Section
			id='chatbot-leads'
			title='Leads and your team'
			lead='Chat conversations and Chat messages, added to the sidebar the first time you save.'>
			<P>
				Every chat is a <strong>Chat conversation</strong>. Open one to see its whole thread, from the first message to
				the last, with the person, the bot and your team side by side and the days marked. Copy or download it as text.
				Who the person is and the follow-up (status, Bot off, team notes) sit beside the thread. When someone leaves
				their details, the conversation is marked <C>Lead</C>; when they ask for a person, <C>Wants a person</C>. Filter by
				status to see who needs a reply. Add an <strong>Automation</strong> on Chat conversations to get an email or a
				notification for each new lead.
			</P>
			<P>
				Turn on <C>Bot off</C> on a conversation to stop the bot in that chat, or set it to <C>Closed</C>.
			</P>
			<P>
				<strong>Answering a website chat yourself.</strong> A website conversation has a reply box under its thread. What
				you send shows up straight away in the visitor’s open chat, marked <C>Team</C>, and the bot stays quiet in that chat
				for the hours set in Behaviour. If the visitor has the page closed, they see it the next time they open the chat,
				and the button shows a dot.
			</P>
		</Section>

		<Section
			id='chatbot-install'
			title='Putting it on your site'
			lead='The Install tab has the code, filled in with your project’s address and key.'>
			<P>
				There are three ways to put the chat on a website: one line of script (most sites), a Cloudflare Worker (no change
				to the site at all), or your own chat box that calls the chatbot. Browsers are let in only from the domains on Site
				setup → Domains (and localhost), and each visitor can send 20 messages every 10 minutes.
			</P>
			<P>
				Want visitors to <strong>talk</strong> to the bot? The Voice tab adds a microphone with your own speech-service key. See{' '}
				<A href='/chatbot-voice'>Voice for the chatbot</A>.
			</P>
			<P>
				Messenger, Instagram and WhatsApp go through your own server, which passes each message on with a <strong>server
				key</strong> (API → Keys) and the channel’s name. When your team answers in that app, your server also sends it to{' '}
				<C>/chatbot/staff</C> so the bot pauses in that chat.
			</P>
			<P>
				<strong>Connecting a Facebook Page.</strong> The Install tab has a <strong>Facebook Page</strong> button with every
				step and the webhook code, filled in with your address and key. In short: make a server key, create a Business app at
				developers.facebook.com with the Messenger product, generate a Page token, put the five values (<C>MINT_SERVER_KEY</C>,{' '}
				<C>META_APP_ID</C>, <C>META_APP_SECRET</C>, <C>META_VERIFY_TOKEN</C>, <C>META_PAGE_ACCESS_TOKEN</C>) on your server, add
				the webhook code, then in Messenger → Webhooks add its address and subscribe to <C>messages</C> and{' '}
				<C>message_echoes</C>. Until Meta approves <C>pages_messaging</C> (App Review and Business Verification) the bot answers
				only people who have a role on the app.
			</P>
			<P>
				<strong>Instagram</strong> uses the same webhook: connect the Page first, turn on Allow access to messages in the
				Instagram app, add the Instagram product, and subscribe the Instagram webhook to the same two events.
			</P>
			<Note>
				No server of your own? Use the <strong>Social bot</strong> page instead: Mint hosts the webhook for you.
			</Note>
		</Section>

		<Section
			id='chatbot-script'
			title='One line of script'
			lead='Install → Website → Add the chat button.'>
			<P>
				Copy the line from the Install tab and paste it just before <C>&lt;/body&gt;</C> on every page. On WordPress use a
				header-and-footer plugin; on Webflow, Wix or Shopify, the custom code box for the footer.
			</P>
			<CodeBlock
				label='Chat script'
				code={`<script src="https://<api>/public/chat.js" data-key="mint_pk_…" defer></script>`}
			/>
			<P>
				A chat button appears in the corner, in the colour and words from Behaviour → Chat button. Answers come over a live
				connection, so a slow AI is never cut off half way, and the conversation follows the visitor from page to page.
				Where a live connection can’t open (some office networks), the chat still works, just without live team replies.
			</P>
			<List
				items={[
					<>
						Open it from your own link or button: <C>window.MintChat.open()</C> (also <C>close()</C> and <C>toggle()</C>).
					</>,
					<>
						Add <C>data-open</C> to the tag to open the chat straight away, for a Contact page.
					</>,
				]}
			/>
		</Section>

		<Section
			id='chatbot-cloudflare'
			title='Through Cloudflare'
			lead='Install → Website → Or through Cloudflare.'>
			<P>
				If the site’s domain is on Cloudflare, Mint can install a small Worker in <strong>your own</strong> Cloudflare
				account. It adds the chat to every page as it passes and carries the chat through your own domain. Nobody changes
				the site, and the free plan is enough. You don’t download or paste anything: you give Mint a token once, and Mint
				installs the Worker and keeps it up to date.
			</P>
			<P id='chatbot-cloudflare-token'>
				<strong>1. Make a token for Mint.</strong> Type the site’s address (it must be one of the project’s domains, Site
				setup → Domains) and click <strong>Make the token for me</strong>. Cloudflare opens with the three permissions Mint
				needs already ticked: Workers Scripts: Edit, Workers Routes: Edit and Zone: Read. Under Zone Resources pick your
				site, then Continue to summary → Create Token, and copy the token. Cloudflare shows it only once.
			</P>
			<P id='chatbot-cloudflare-install'>
				<strong>2. Paste it and install.</strong> Paste the token and click <strong>Check token</strong>. Mint shows the
				account, the site and the two routes it will add (<C>yoursite.com/*</C> and <C>www.yoursite.com/*</C>). Click{' '}
				<strong>Install</strong>: Mint uploads the chat Worker into your account with the project’s key and adds the routes.
				The site’s DNS records must be proxied (the orange cloud). If another Worker already runs on those routes, Mint asks
				before it takes them over, and gives them back when you remove the chat Worker.
			</P>
			<P>
				Pages load as before, with the chat added before <C>&lt;/body&gt;</C>; pictures, files and forms pass through
				untouched. If the Worker or Mint can’t be reached, pages still load. When the chatbot is off or its button is turned
				off, the Worker leaves pages alone.
			</P>
			<P id='chatbot-cloudflare-manage'>
				<strong>Afterwards.</strong> The same place shows the account, site, Worker version and routes, and checks that your
				site answers through the Worker. <strong>Update</strong> appears when there is a newer Worker.{' '}
				<strong>Use another token or site</strong> moves it, and <strong>Remove from Cloudflare</strong> deletes the Worker
				and its routes and forgets the token. Mint keeps the token locked on its side and never shows it again.
			</P>
			<Note>
				Cloudflare runs one Worker per route. If the site already uses Mint’s SEO Worker, use the script line instead.
			</Note>
		</Section>

		<Section
			id='chatbot-website'
			title='Your own chat box'
			lead='Install → Website → Or your own chat box.'>
			<P>
				Already have a chat box? Send each message to the chatbot and show the reply. Keep one <C>visitorId</C> per visitor
				(for example in localStorage) so their messages stay in one conversation.
			</P>
			<CodeBlock
				label='Website'
				code={`const res = await fetch('https://<api>/public/api/chatbot/chat?apiKey=mint_pk_…', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ visitorId, message, page: location.pathname }),
});
const { reply } = await res.json();`}
			/>
			<P>
				<C>GET /chatbot/thread?visitorId=…</C> gives the visitor’s conversation so far, to show when they come back.
			</P>
		</Section>

		<Section
			id='social-bot'
			title='Social bot: Messenger and Instagram'
			lead='AI → Social bot. Your chatbot answers your Facebook Page and its Instagram account, with no server of your own.'>
			<P>
				The easy way is <strong>Connect Facebook</strong>: sign in with Facebook and pick your Page. Teams that want their own
				app’s name on the messages can still use their own Meta app (steps 1–5 below, under <strong>Use my own Meta app</strong>).
				Either way the bot uses the same AI, instructions, knowledge and daily limit as the Chatbot page, and its chats appear
				under Chat conversations. Save the chatbot on the Chatbot page first.
			</P>
		</Section>

		<Section
			id='social-bot-connect'
			title='Connect Facebook'
			lead='AI → Social bot → Connect Facebook. No Meta app of your own.'>
			<List
				items={[
					<>
						Press <strong>Connect Facebook</strong> and sign in with a Facebook account that is an admin of the Page. Facebook
						asks which Pages and businesses to share: tick the Pages the bot should answer on.
					</>,
					<>Back in Mint, pick the Pages and press Connect. Each Page’s linked Instagram account comes with it.</>,
					<>
						For Instagram, the account must be a professional account linked to the Page, with{' '}
						<strong>Allow access to messages</strong> on (Instagram → Settings → Messages and story replies → Message controls →
						Connected tools).
					</>,
					<>Send the Page a message to test it. Each Page has its own Messenger and Instagram switches, and Disconnect.</>,
					<>
						<strong>Disconnect</strong> asks whether to delete the Page’s saved chats too. Leave it off and they stay in Chat
						conversations. Tick it and the chats, their messages and the contact details on them are deleted for good, which
						can’t be undone. Nothing is deleted on Facebook or Instagram. Your role needs permission to delete records.
					</>,
					<>
						A Page belongs to one project. Connecting it in another project moves it there. If Facebook stops accepting a
						Page (its admin left, changed their password or removed the app), you get a notification and a{' '}
						<strong>Reconnect</strong> button.
					</>,
				]}
			/>
		</Section>

		<Section
			id='social-bot-app'
			title='1. Make a Meta app'
			lead='At developers.facebook.com → My Apps → Create app.'>
			<List
				items={[
					<>Sign in with the Facebook account that manages your Page.</>,
					<>
						Pick the use case <strong>Engage with customers on Messenger from Meta</strong>, and add{' '}
						<strong>Manage messaging &amp; content on Instagram</strong> for Instagram.
					</>,
					<>Connect it to your business portfolio and create it.</>,
					<>
						<strong>App settings → Basic</strong> shows the App ID and the App secret. You paste both in step 4.
					</>,
				]}
			/>
		</Section>

		<Section
			id='social-bot-page'
			title='2. Connect your Page (and Instagram)'
			lead='Messenger → Messenger API Settings → Generate access tokens.'>
			<P>
				Press Connect, pick your Page and allow what Meta asks for, then press Generate and copy the{' '}
				<strong>Page access token</strong>. For Instagram, the account must be a professional account linked to the Page,
				with <C>Allow access to messages</C> turned on in the Instagram app (Settings → Messages and story replies →
				Message controls → Connected tools).
			</P>
		</Section>

		<Section
			id='social-bot-webhook'
			title='3. Point the webhook at Mint'
			lead='Messenger API Settings → Configure webhooks.'>
			<P>
				Paste the <strong>Callback URL</strong> and <strong>Verify token</strong> from the Social bot page and press Verify
				and save. The address looks like <C>https://api.mintapp.cloud/public/meta/&lt;project id&gt;</C>. Subscribe to{' '}
				<C>messages</C> and <C>message_echoes</C>. For Instagram, add the same address and token under Instagram → Configure
				webhooks, field <C>messages</C>.
			</P>
			<P>
				Every call is signed with your App secret, so only your app can use the address. <strong>New token</strong> makes a
				new verify token; paste it into Meta and verify again.
			</P>
		</Section>

		<Section
			id='social-bot-keys'
			title='4. Give Mint the app’s keys'
			lead='App ID, App secret and Page access token, then Save and connect.'>
			<P>
				Mint checks each one with Meta, stores the Page’s name, and asks Meta to send that Page’s messages to the webhook.
				The secret and the token are kept sealed; the page shows only their last 4 characters. Paste a new one any time to
				replace it.
			</P>
		</Section>

		<Section
			id='social-bot-live'
			title='5. Test it, then go live'
			lead='The Status panel shows the last call from Meta and the last error.'>
			<P>
				Message your Page from an account with a role on the app; the bot answers in a few seconds. While the app is in
				Development mode only those people get answers. To answer everyone, get <strong>Advanced access</strong> to{' '}
				<C>pages_messaging</C> (and <C>instagram_manage_messages</C>) in App Review, then switch the app to Live.
			</P>
			<P>
				When your team writes in a chat from Meta Business Suite, the bot goes quiet there for the hours set on the Chatbot
				page. The <strong>Answer on</strong> switches turn Messenger or Instagram off.
			</P>
		</Section>
		<Section
			id='social-bot-whatsapp'
			title='Social bot: WhatsApp'
			lead='AI → Social bot → WhatsApp tab. Your chatbot answers your WhatsApp Business number.'>
			<P>
				The Social bot page has two tabs: <strong>Facebook &amp; Instagram</strong> and <strong>WhatsApp</strong>. On the
				WhatsApp tab, <strong>Connect WhatsApp</strong> signs you in with Facebook and sets up the number in a few
				minutes, with no Meta app of your own. Teams that want their own app can use <strong>Use my own WhatsApp app</strong>{' '}
				instead. Either way the bot uses the same AI, instructions, knowledge and daily limit as the Chatbot page, and its
				chats appear under Chat conversations.
			</P>
		</Section>

		<Section
			id='social-bot-whatsapp-before'
			title='Before you connect WhatsApp'
			lead='What you need, and what WhatsApp asks of you.'>
			<List
				items={[
					<>
						<strong>A phone number for the bot.</strong> It can’t be in use on the WhatsApp or WhatsApp Business app at the
						same time. Use a new number, or delete the WhatsApp account on that number first. It must be able to get an SMS
						or a call for the code.
					</>,
					<>A Facebook account. Meta puts the number in a WhatsApp Business account under your business portfolio.</>,
					<>
						A <strong>display name</strong> that matches your business. Meta checks it before the name shows to customers.
					</>,
					<>
						<strong>The 24-hour window.</strong> The bot answers freely within 24 hours of a customer’s last message. It
						never starts a conversation on its own.
					</>,
					<>
						<strong>Meta bills your WhatsApp Business account</strong>, not Mint. Replies inside the 24-hour window are
						free today; see Meta’s WhatsApp pricing page for your country.
					</>,
					<>
						New businesses can talk to a limited number of people a day until Meta <strong>verifies the business</strong>{' '}
						(Business settings → Security centre).
					</>,
				]}
			/>
		</Section>

		<Section
			id='social-bot-whatsapp-connect'
			title='Connect WhatsApp'
			lead='AI → Social bot → WhatsApp → Connect WhatsApp. No Meta app of your own.'>
			<List
				items={[
					<>
						Press <strong>Connect WhatsApp</strong>. A Facebook window opens: sign in, pick or create your business
						portfolio and a WhatsApp Business account, then add your phone number and display name and enter the code Meta
						sends.
					</>,
					<>
						Back in Mint, pick the number and set a <strong>6-digit PIN</strong> (two-step verification). Keep it: Meta asks
						for it if the number is ever registered again.
					</>,
					<>
						Press Connect. Mint registers the number and asks Meta to send its messages to Mint. Send the number a WhatsApp
						message to test it.
					</>,
					<>
						Each number has its own on switch, status, last message and Disconnect. <strong>Add another number</strong>{' '}
						connects more. Disconnect can delete the number’s saved chats too, the same way as for a Page.
					</>,
					<>
						A number belongs to one project; connecting it in another project moves it there. If Meta stops accepting the
						connection, you get a notification and a <strong>Reconnect</strong> button.
					</>,
				]}
			/>
		</Section>

		<Section
			id='social-bot-whatsapp-own'
			title='WhatsApp with your own app'
			lead='Turn on “Use my own WhatsApp app” and follow the steps below.'>
			<P>
				Use this when you already run a Meta app with WhatsApp, or want your own app in charge. You make the app, add the
				number, and give Mint a token; Mint does the rest.
			</P>
		</Section>

		<Section
			id='social-bot-whatsapp-app'
			title='1. Make a Meta app with WhatsApp'
			lead='At developers.facebook.com → My Apps → Create app.'>
			<P>
				Pick the use case <strong>Connect with customers through WhatsApp</strong>, connect the app to your business
				portfolio and create it. <strong>App settings → Basic</strong> shows the App ID and App secret.
			</P>
		</Section>

		<Section
			id='social-bot-whatsapp-number'
			title='2. Add your phone number'
			lead='WhatsApp → API Setup (or WhatsApp Manager → Phone numbers).'>
			<P>
				Add the number, verify it with the code, and set its two-step verification PIN. Copy the{' '}
				<strong>Phone number ID</strong> and the <strong>WhatsApp Business account ID</strong>; both are long numbers, not
				the phone number itself.
			</P>
		</Section>

		<Section
			id='social-bot-whatsapp-token'
			title='3. Make a token that never expires'
			lead='Business settings → Users → System users.'>
			<P>
				Add a system user (Admin), assign it your app and the WhatsApp Business account with full control, then{' '}
				<strong>Generate new token</strong> for your app with expiry <C>Never</C> and the permissions{' '}
				<C>whatsapp_business_messaging</C> and <C>whatsapp_business_management</C>. The temporary token on API Setup lasts
				only a day, so don’t use it.
			</P>
		</Section>

		<Section
			id='social-bot-whatsapp-webhook'
			title='4. Point the webhook at Mint'
			lead='WhatsApp → Configuration → Webhook → Edit.'>
			<P>
				Paste the <strong>Callback URL</strong> and <strong>Verify token</strong> from the WhatsApp tab and press Verify and
				save. The address looks like <C>https://api.mintapp.cloud/public/whatsapp/&lt;project id&gt;</C>. Then subscribe to
				the field <C>messages</C>. <strong>New token</strong> makes a new verify token; paste it into Meta and verify again.
			</P>
		</Section>

		<Section
			id='social-bot-whatsapp-keys'
			title='5. Give Mint the keys'
			lead='App ID, App secret, Phone number ID, WhatsApp Business account ID and access token, then Save and connect.'>
			<P>
				Mint checks the number and token with Meta, stores the number and its display name, and subscribes your app to the
				WhatsApp Business account. Every call from Meta is checked against your App secret. The secret and the token are
				kept sealed; the page shows only their last 4 characters.
			</P>
		</Section>

		<Section
			id='social-bot-whatsapp-live'
			title='6. Test it, then go live'
			lead='The Status panel shows the last message from Meta and the last error.'>
			<P>
				Send the number a WhatsApp message; the bot answers in a few seconds. While the app is in Development mode it only
				answers numbers added as test recipients. Switch the app to Live (and verify your business) to answer everyone. The{' '}
				<strong>Answer on</strong> switch turns WhatsApp off without disconnecting.
			</P>
			<P>
				When your team replies from the WhatsApp Business app on a connected number, the bot goes quiet in that chat for the
				hours set on the Chatbot page.
			</P>
		</Section>
	</Guide>
);

export default Chatbot;
