import Guide from '@/components/docs/Guide';
import { A, List, Note, P, Section, Terms } from '@/components/docs/prose';
import { guideMeta } from '@/lib/seo';

export const metadata = guideMeta('/chatbot-voice');

/**
 * Voice for the AI chatbot (backend docs/voice): visitors talk and hear the answer, with the project's own speech-service key.
 * One section per service, with the steps the Voice tab shows (mint-tenant chatbot/_components/voiceProviders.ts) — change them together.
 * Section ids are GuideLink targets in mint-tenant (tenant/GuideLink.tsx).
 */

type Service = { id: string; name: string; does: string; url: string; steps: string[]; note: string };

const SERVICES: Service[] = [
	{
		id: 'voice-openai',
		name: 'OpenAI',
		does: 'Hears and speaks',
		url: 'https://platform.openai.com/api-keys',
		steps: ['Sign in to the OpenAI platform.', 'Open API keys and choose Create new secret key.', 'Copy the key now. It is shown once.', 'Add some billing credit under Settings → Billing, or calls are refused.'],
		note: 'Clear voices and good hearing in many languages. The same key can run the chat AI too.',
	},
	{
		id: 'voice-elevenlabs',
		name: 'ElevenLabs',
		does: 'Hears and speaks',
		url: 'https://elevenlabs.io/app/settings/api-keys',
		steps: ['Sign in to ElevenLabs.', 'Open your profile → API keys and choose Create API key.', 'Allow it Text to Speech, Speech to Text and read access to Voices.', 'Copy the key.'],
		note: 'The most natural-sounding voices, and a big library to pick from.',
	},
	{
		id: 'voice-deepgram',
		name: 'Deepgram',
		does: 'Hears and speaks',
		url: 'https://console.deepgram.com/signup?jump=keys',
		steps: ['Sign up (new accounts get free credit) and open your project.', 'Go to API Keys and choose Create a New API Key.', 'Give it the Member role and copy the key.'],
		note: 'Very fast hearing. Its spoken voices are English.',
	},
	{
		id: 'voice-groq',
		name: 'Groq',
		does: 'Hears only',
		url: 'https://console.groq.com/keys',
		steps: ['Sign in to the Groq console.', 'Open API Keys and choose Create API Key.', 'Copy the key.'],
		note: 'Cheap, quick hearing. Pair it with another service for the voice.',
	},
	{
		id: 'voice-google',
		name: 'Google Cloud',
		does: 'Hears and speaks',
		url: 'https://console.cloud.google.com/apis/credentials',
		steps: [
			'Pick or create a project in the Google Cloud console and make sure billing is on.',
			'In APIs & Services → Library, enable “Cloud Speech-to-Text API” and “Cloud Text-to-Speech API”.',
			'Open Credentials → Create credentials → API key.',
			'Restrict the key to those two APIs, then copy it.',
		],
		note: 'Strong Bangla and many other languages.',
	},
	{
		id: 'voice-azure',
		name: 'Azure AI Speech',
		does: 'Hears and speaks',
		url: 'https://portal.azure.com',
		steps: [
			'In the Azure portal choose Create a resource and search for “Speech”.',
			'Pick a region (for example eastus) and the free F0 tier, then create it.',
			'Open the resource → Keys and Endpoint.',
			'Copy KEY 1 and the Location / Region, and paste both into Mint.',
		],
		note: 'Natural Bangla voices. Needs the region as well as the key.',
	},
	{
		id: 'voice-cartesia',
		name: 'Cartesia',
		does: 'Hears and speaks',
		url: 'https://play.cartesia.ai/keys',
		steps: ['Sign in to Cartesia.', 'Open API Keys and choose New.', 'Copy the key.'],
		note: 'Very low delay between a question and the spoken answer.',
	},
	{
		id: 'voice-assemblyai',
		name: 'AssemblyAI',
		does: 'Hears only',
		url: 'https://www.assemblyai.com/dashboard',
		steps: ['Sign in to AssemblyAI.', 'Open your dashboard and copy the API key.'],
		note: 'Accurate, a little slower than the others because it works through a queue.',
	},
];

const SECTIONS = [
	{ id: 'voice', title: 'What voice does' },
	{ id: 'voice-pick', title: 'Who hears, who speaks' },
	{ id: 'voice-limit', title: 'The daily limit' },
	{ id: 'voice-test', title: 'Trying it' },
	...SERVICES.map(s => ({ id: s.id, title: s.name })),
];

const ChatbotVoice = () => (
	<Guide
		href='/chatbot-voice'
		sections={SECTIONS}
		open={{ href: '/chatbot?tab=voice', label: 'Open Voice' }}>
		<Section
			id='voice'
			title='What voice does'
			lead='Chatbot → Voice tab. Visitors talk to the bot and hear the answer.'>
			<P>
				With voice on, the chat on your website shows a microphone. A visitor taps it, speaks, pauses, and the bot answers in
				writing and out loud. Messages spoken this way are saved in the conversation like typed ones, marked as <strong>Voice</strong>.
			</P>
			<P>
				You bring your <strong>own</strong> speech service. Paste its key, Mint tests it, and from then on it hears your visitors and
				speaks the bot’s replies. The service bills your account directly for what is used; Mint adds nothing on top. No key, no
				microphone: the chat stays typed. The free <strong>browser</strong> option needs no key (Chrome, Edge and Safari on the
				visitor’s device; not Firefox).
			</P>
			<Note>
				The key is kept encrypted. After saving, the page shows only its last four characters, and it never comes back to the
				browser. Voice isn’t switched on by Mint for you: turn it on yourself once a service is chosen for hearing and for speaking.
			</Note>
		</Section>

		<Section
			id='voice-pick'
			title='Who hears, who speaks'
			lead='Two choices, saved as you make them.'>
			<Terms
				rows={[
					[<strong key='h'>Hearing</strong>, 'Turns what the visitor says into text. Any service with a working key that can hear, or the free browser option.'],
					[<strong key='l'>Language</strong>, 'What visitors speak. “Detect it” works for most services; pick one (Bangla, Hindi, Arabic…) when you know it.'],
					[<strong key='s'>Speaking</strong>, 'Reads the bot’s replies aloud. Services that only hear (Groq, AssemblyAI) aren’t offered here.'],
					[<strong key='v'>Voice</strong>, 'The voice for the service you chose, with Play a sample to listen first.'],
				]}
			/>
			<P>
				Hearing and speaking can be different services. A common pairing is a cheap, quick one to hear and a nicer-sounding one
				to speak. The switch at the top turns voice on once both are chosen. Remove a key and voice switches itself off if that
				service was in use, rather than leaving a microphone that can’t work.
			</P>
		</Section>

		<Section
			id='voice-limit'
			title='The daily limit'
			lead='Minutes of voice a day, set on the Voice tab.'>
			<P>
				It caps how much hearing and speaking can be used in a day, so a busy day (or someone playing with the microphone)
				can’t build up a surprise bill. After the limit the chat carries on typed, and voice returns the next day. The default is
				60 minutes.
			</P>
		</Section>

		<Section
			id='voice-test'
			title='Trying it'
			lead='The Try it chat on the Chatbot page.'>
			<P>
				Once voice is on, the demo chat gets a microphone and a speaker button. Tap the microphone, speak, tap the square to
				send. The bot’s answer is read aloud; the speaker button silences it. Nothing is saved, as with any demo chat. It uses
				the same services as your visitors will, so it is the quickest way to check a key and a voice.
			</P>
			<List
				items={[
					<>The browser asks to use your microphone the first time. If it was blocked, allow it for the site in the address bar.</>,
					<>No sound? Check the voice with <strong>Play a sample</strong> on the Voice tab first, then the microphone.</>,
					<>Visitors’ audio goes straight to your speech service and is not stored by Mint. Only the text is saved in the conversation.</>,
				]}
			/>
		</Section>

		{SERVICES.map(s => (
			<Section
				key={s.id}
				id={s.id}
				title={s.name}
				lead={s.does}>
				<P>{s.note}</P>
				<List
					ordered
					items={s.steps}
				/>
				<P>
					<A href={s.url}>Get a {s.name} key</A>, then paste it on the Voice tab and choose <strong>Test &amp; save</strong>. Mint
					makes a small call to {s.name} to check it; if it refuses, the page shows what {s.name} said.
					{s.id === 'voice-azure' && ' Azure also needs the region you picked, such as eastus.'}
				</P>
			</Section>
		))}
	</Guide>
);

export default ChatbotVoice;
