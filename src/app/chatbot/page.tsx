import Guide from '@/components/docs/Guide';
import { C, CodeBlock, List, Note, P, Section, Terms } from '@/components/docs/prose';
import { guideMeta } from '@/lib/seo';

export const metadata = guideMeta('/chatbot');

/** The AI chatbot (backend docs/chatbot): turning it on, the key, behaviour, knowledge, the demo chat, putting it on a site. Sections are GuideLink targets. */

const SECTIONS = [
	{ id: 'chatbot', title: 'What the chatbot is' },
	{ id: 'chatbot-key', title: 'AI and key' },
	{ id: 'chatbot-behaviour', title: 'How it behaves' },
	{ id: 'chatbot-knowledge', title: 'What it knows' },
	{ id: 'chatbot-try', title: 'Trying it' },
	{ id: 'chatbot-leads', title: 'Leads and your team' },
	{ id: 'chatbot-install', title: 'Putting it on your site' },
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
		</Section>

		<Section
			id='chatbot-install'
			title='Putting it on your site'
			lead='The Install tab has the code, filled in with your project’s address and key.'>
			<P>
				Your website’s chat box sends each message to the chatbot and shows the reply. Browsers are let in only from the
				domains on Site setup → Domains (and localhost), and each visitor can send 20 messages every 10 minutes.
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
	</Guide>
);

export default Chatbot;
