import Guide from '@/components/docs/Guide';
import { A, C, CodeBlock, List, Note, P, Section, Terms } from '@/components/docs/prose';
import { PROJECT_KEY, PUBLIC_API } from '@/lib/config';
import { guideMeta } from '@/lib/seo';

export const metadata = guideMeta('/marketing');

/** SMS and email marketing (backend docs/marketing/EMAIL_SMS.md, ES-02…ES-16). Every section id is a GuideLink target in the panel. */

const SECTIONS = [
	{ id: 'marketing', title: 'What Marketing is' },
	{ id: 'marketing-setup', title: 'Setting it up' },
	{ id: 'marketing-sms-account', title: 'Choosing an SMS gateway' },
	{ id: 'marketing-bulksmsbd', title: 'Your BulkSMSBD account' },
	{ id: 'marketing-twilio', title: 'Your Twilio account' },
	{ id: 'marketing-own-gateway', title: 'Another SMS company' },
	{ id: 'marketing-countries', title: 'SMS to more than one country' },
	{ id: 'marketing-email-account', title: 'Your email account' },
	{ id: 'marketing-business', title: 'Your business' },
	{ id: 'marketing-turn-on', title: 'Turning it on' },
	{ id: 'marketing-dashboard', title: 'The dashboard' },
	{ id: 'marketing-contacts', title: 'Contacts' },
	{ id: 'marketing-import', title: 'Importing a list' },
	{ id: 'marketing-from-page', title: 'Bringing people in from a page' },
	{ id: 'marketing-sign-up', title: 'A sign-up form on your website' },
	{ id: 'marketing-api', title: 'From your own server' },
	{ id: 'marketing-consent', title: 'Who agreed to hear from you' },
	{ id: 'marketing-groups', title: 'Groups' },
	{ id: 'marketing-auto-groups', title: 'Groups that fill themselves' },
	{ id: 'marketing-campaigns', title: 'Making a campaign' },
	{ id: 'marketing-who', title: 'Step 1: who gets it' },
	{ id: 'marketing-message', title: 'Step 2: an SMS' },
	{ id: 'marketing-email-campaign', title: 'Step 2: an email' },
	{ id: 'marketing-details', title: 'Names and other details' },
	{ id: 'marketing-count', title: 'How SMS are counted' },
	{ id: 'marketing-when', title: 'Step 3: when it goes out' },
	{ id: 'marketing-check', title: 'Step 4: check and send' },
	{ id: 'marketing-report', title: 'The report of an SMS' },
	{ id: 'marketing-email-report', title: 'The report of an email' },
	{ id: 'marketing-paused', title: 'Paused and stopped campaigns' },
	{ id: 'marketing-calendar', title: 'The calendar' },
	{ id: 'marketing-saved', title: 'Saved messages' },
	{ id: 'marketing-emails', title: 'Saved emails' },
	{ id: 'marketing-designer', title: 'Designing an email' },
	{ id: 'marketing-email-preview', title: 'Preview and test' },
	{ id: 'marketing-brand', title: 'Your brand in emails' },
	{ id: 'marketing-stop', title: 'How people stop your SMS' },
	{ id: 'marketing-replies', title: 'People who answer STOP' },
	{ id: 'marketing-unsubscribe', title: 'How people unsubscribe from your emails' },
	{ id: 'marketing-settings', title: 'Settings' },
	{ id: 'marketing-roles', title: 'Who can do what' },
	{ id: 'marketing-remove', title: 'Turning it off or removing it' },
];

const Marketing = () => (
	<Guide
		href='/marketing'
		sections={SECTIONS}
		open={{ href: '/projects', label: 'Open your projects' }}>
		<Section
			id='marketing'
			title='What Marketing is'
			lead='Send emails and SMS to your customers, now or at a time you pick, and see how they did.'>
			<P>
				Marketing is a widget for your team. A project doesn’t have it until you add it, and once it’s on, a{' '}
				<strong>Marketing</strong> section appears in the sidebar with a dashboard, campaigns, a calendar, contacts, groups,
				templates and settings.
			</P>
			<P>
				Send email, SMS or both. You only see what you chose, and you can add the other one later in Settings; contacts and groups are
				the same for both.
			</P>
			<List
				items={[
					<>
						<strong>Email</strong> goes out from your own email account, to any country. It costs nothing extra here.
					</>,
					<>
						<strong>SMS</strong> goes through a gateway: BulkSMSBD in Bangladesh, Twilio for other countries, or another SMS company you connect yourself. You open your own account
						with it and pay it directly; MINT adds nothing to the price.
					</>,
				]}
			/>
		</Section>

		<Section
			id='marketing-setup'
			title='Setting it up'
			lead='About five minutes. For people who build in the project, or manage it.'>
			<List
				ordered
				items={[
					<>
						Open <strong>Widgets</strong> in the sidebar (under API, or under Site in a website project), press <strong>Add a widget</strong> and choose <strong>Marketing</strong>.
					</>,
					<>Choose what to send: SMS and email, only email, or only SMS.</>,
					<>
						For email, choose the account your emails come from and send yourself a test (<A href='#marketing-email-account'>below</A>).
					</>,
					<>
						For SMS, choose the country you send to, then the gateway: the company that sends your SMS. Connect your account with it (
						<A href='#marketing-sms-account'>below</A>) and send yourself one test SMS. You can add more countries.
					</>,
					<>Check your business name, time zone and sending hours, and turn it on.</>,
				]}
			/>
			<P>It saves as you go, so you can close it and finish later from the Widgets page.</P>
		</Section>

		<Section
			id='marketing-sms-account'
			title='Choosing an SMS gateway'
			lead='The gateway is the company that sends your SMS. Which one depends on the country.'>
			<Terms
				head={['You send to', 'Use']}
				rows={[
					['Bangladesh', <><A href='#marketing-bulksmsbd'>BulkSMSBD</A>. It’s made for Bangladesh and costs far less there than any international gateway.</>],
					['Any other country', <><A href='#marketing-twilio'>Twilio</A>. The price is different in each country, and some countries ask you to register first.</>],
					['A company near you', <>If you already have an account with one, or it costs less, <A href='#marketing-own-gateway'>connect it yourself</A>.</>],
					['Both', <>Connect both. Each country goes through its own gateway, in the same campaign. See <A href='#marketing-countries'>SMS to more than one country</A>.</>],
				]}
			/>
			<P>When you pick a country, MINT tells you what it asks for before you type anything. Gateways marked Coming can’t be used yet.</P>
		</Section>

		<Section
			id='marketing-bulksmsbd'
			title='Your BulkSMSBD account'
			lead='Where to find the two things MINT asks for.'>
			<List
				ordered
				items={[
					<>
						Open an account at <A href='https://bulksmsbd.com'>bulksmsbd.com</A> and recharge it. New accounts can start small.
					</>,
					<>
						Get a <strong>sender ID</strong>, the number or name people see. A number is ready at once. A brand name takes a few
						working days, and BulkSMSBD asks for your business papers.
					</>,
					<>
						In your BulkSMSBD panel, open <strong>Developer / API</strong> and copy the <strong>API key</strong>. Copy the sender
						ID from the Sender ID page, exactly as it’s written there.
					</>,
					<>
						Paste both into MINT, type what BulkSMSBD charges you for one SMS, and press <strong>Connect BulkSMSBD</strong>. MINT
						checks the key and shows your balance.
					</>,
				]}
			/>
			<P>
				Your key is stored locked and is never shown again, not even to you. To change it, paste a new one in Marketing → Settings.
				If the new one doesn’t work, MINT says so and keeps using the old one.
			</P>
			<Note>
				BulkSMSBD only sends <strong>Bangla</strong> from a brand name sender. MINT reminds you if you write in English with one.
			</Note>
			<Terms
				head={['If it says', 'Do this']}
				rows={[
					['BulkSMSBD doesn’t know this API key', 'Copy it again from Developer / API, the whole of it.'],
					['The sender ID isn’t right', 'Copy it from the Sender ID page, and check there that it’s approved.'],
					['BulkSMSBD is blocking our server', 'In its panel, switch off the IP check (IP whitelist), or ask its support to.'],
					['Your account isn’t verified yet', 'Ask BulkSMSBD’s support to verify it.'],
					['Your balance is too low, or has expired', 'Recharge your BulkSMSBD account, then try again.'],
				]}
			/>
		</Section>

		<Section
			id='marketing-twilio'
			title='Your Twilio account'
			lead='For every country but Bangladesh. MINT asks for three things.'>
			<List
				ordered
				items={[
					<>
						Open an account at <A href='https://www.twilio.com/try-twilio'>twilio.com</A> and add some money to it. A trial account only
						sends to numbers you’ve verified there.
					</>,
					<>
						Get a <strong>sender</strong>. That’s a phone number you rent from Twilio, a name of up to 11 letters (not for the US and
						Canada), or a Messaging Service, which picks the right number for each country.
					</>,
					<>
						In the Twilio Console, open <strong>Messaging, Settings, Geo permissions</strong> and switch on each country you send to.
					</>,
					<>
						On the Console’s first page, copy the <strong>Account SID</strong> (it starts with AC) and the <strong>auth token</strong>. An
						API key doesn’t work here.
					</>,
					<>
						Paste them into MINT with your sender, and press <strong>Connect Twilio</strong>. MINT shows your balance and looks up the
						price for your country. You can change the price.
					</>,
					<>Send yourself a test. MINT waits a few seconds and tells you if it arrived.</>,
				]}
			/>
			<Note>
				For the <strong>United States</strong>, register your business and your number in Twilio before anything else. Twilio calls it A2P
				10DLC, or Toll-Free Verification for a toll-free number. It can take days or weeks, and until it’s done the phone networks refuse
				your messages.
			</Note>
			<P>
				The price from Twilio’s list doesn’t include the small fee US and Canadian phone networks add to each SMS. Type your own price if
				you want it counted.
			</P>
			<Terms
				head={['If it says', 'Do this']}
				rows={[
					['Twilio doesn’t accept this Account SID and auth token', 'Copy both again. If you made a new auth token in Twilio, the old one stops working.'],
					['Your account isn’t allowed to send to this country', 'Switch the country on under Geo permissions in the Twilio Console.'],
					['Your US number isn’t registered yet', 'Finish A2P 10DLC in the Twilio Console and wait until it’s approved.'],
					['Your account is a trial', 'Upgrade it in the Twilio Console.'],
					['This sender isn’t a number of your account', 'Write it with + and the country code, as in the Console.'],
				]}
			/>
		</Section>

		<Section
			id='marketing-own-gateway'
			title='Another SMS company'
			lead='Connect a company that isn’t on the list, with the example on its API page. About ten minutes.'>
			<P>
				It works with any company that lets a website or an app send SMS through a web address. Look for <strong>API</strong>,{' '}
				<strong>Developer</strong> or <strong>HTTP API</strong> in its panel or on its website. If you can’t find it, ask its support for
				“the API document for sending an SMS”.
			</P>
			<List
				ordered
				items={[
					<>
						In Marketing, choose your country, then <strong>Another SMS company</strong>.
					</>,
					<>
						On the company’s API page, copy the example for sending one SMS. It’s a long web address, or a command that starts with{' '}
						<C>curl</C>. Paste it into MINT and press <strong>Fill in the form</strong>.
					</>,
					<>Write the company’s name, and check what goes in each field. The table below says what each choice means.</>,
					<>
						Paste your key and your sender ID. Choose how the company wants numbers written, and type what it charges for one SMS.
					</>,
					<>
						Press <strong>Connect</strong>, and send a test SMS to your phone.
					</>,
					<>
						MINT shows what the company answered. If the SMS arrived, say so, and choose the part of the answer that shows it worked. MINT
						looks for that part every time, to know who got your SMS.
					</>,
				]}
			/>
			<P>An example can look like this:</P>
			<CodeBlock
				label='example'
				code='https://api.example.com/sendsms?api_key=YOUR_KEY&to=8801712345678&msg=Hello&sender_id=MyShop'
			/>
			<Terms
				head={['In a field', 'What it holds']}
				rows={[
					['Their number', 'The number of each person. Every company has one field for it, often called to, number or msisdn.'],
					['The message', 'Your SMS. Often called message, msg or text.'],
					['Sender ID', 'The name or number people see. The company gives it to you.'],
					['Secret key', 'Your API key, token or password. It’s stored locked and never shown again.'],
					['Fixed value', 'The same in every SMS, like your user name or a route.'],
					['By letters', 'Two values, if the company wants to know when a message isn’t in English letters. For example text, and unicode for Bangla.'],
					['New code', 'A different code for each SMS, if the company asks for a reference.'],
				]}
			/>
			<P>
				The last choice in a row says where the field goes. Leave it as it is unless the page says <strong>header</strong>. A key is often
				sent in a header called <C>Authorization</C>; then paste <C>Bearer</C>, a space and your key, if that’s how the example writes it.
			</P>
			<Note>
				Choose a part of the answer that would be different if the SMS had failed, like <C>status is “SUCCESS”</C>. If you choose one that’s
				always there, MINT counts every SMS as sent.
			</Note>
			<Terms
				head={['If it says', 'Do this']}
				rows={[
					['It didn’t let us in', 'Copy the key again. If the company only takes requests from certain servers (an IP list), switch that off: MINT’s servers don’t keep one address.'],
					['Nothing takes SMS at this address', 'Compare the address with the API page, letter by letter.'],
					['The address has to start with https://', 'Ask the company for its https address. Without it, others on the way could read your key.'],
					['Nobody in the last 10 got it', 'The company refused everyone, so MINT paused the campaign. What it said is in the same message: often an empty balance. Put it right, then carry on.'],
					['It didn’t arrive, though the answer looks fine', 'Check how numbers are written, and that your sender ID is approved.'],
				]}
			/>
			<List
				items={[
					<>
						<strong>What you don’t get.</strong> MINT can’t show your balance there, or whether each SMS arrived. Those are in the company’s
						own panel. People stop your SMS with a link.
					</>,
					<>
						<strong>Changing it.</strong> Press Change in Marketing → Settings. After you change anything but the name, the currency or the
						price, send yourself a test again. If the address moves to another server, paste your key again too.
					</>,
					<>
						<strong>More than one.</strong> You can connect up to five companies this way.
					</>,
					<>
						<strong>What can’t be connected.</strong> A company that wants every message encrypted, or that only takes requests from one
						fixed IP address. Ask its support if either can be switched off.
					</>,
				]}
			/>
		</Section>

		<Section
			id='marketing-countries'
			title='SMS to more than one country'
			lead='In Marketing → Settings, press Add a country.'>
			<P>
				Each country goes through one gateway, at its own price. Write one campaign, and each person gets it through the gateway for their
				country. Costs in two currencies are shown side by side, not added up.
			</P>
			<List
				items={[
					<>
						<strong>Numbers.</strong> Choose which country numbers without a country code are from. Write all others with +, like +44 7700
						900123. People in a country you haven’t added are left out, and the campaign says how many.
					</>,
					<>
						<strong>Hours.</strong> Your sending hours count by the clock where each person is, and some countries have hours of their own,
						like 8 am to 9 pm in the US. Where it’s night, people get it in their morning. Check and send shows when.
					</>,
					<>
						<strong>Links.</strong> Phone networks in India, Malaysia, the UAE and Saudi Arabia block an SMS with a web address. If your
						message has one, people there are left out.
					</>,
					<>
						<strong>Moving a country</strong> to another gateway: add it again and choose the other one. That waits until no campaign is on
						its way there.
					</>,
				]}
			/>
			<Note>MINT knows the main rules of the countries it names, not every law. Check what yours says about advertising by SMS.</Note>
		</Section>

		<Section
			id='marketing-email-account'
			title='Your email account'
			lead='Which address your campaigns come from, and how many it may send.'>
			<List
				ordered
				items={[
					<>
						Choose one of the project’s <A href='/email#email-accounts'>email accounts</A>, or connect a new one. It’s the same list as in
						Project → Email.
					</>,
					<>Send yourself a test. It arrives the way your customers will see it.</>,
					<>
						See if your emails <A href='/email#email-domain'>will reach the inbox</A>, and add what’s missing.
					</>,
					<>
						Check how many emails an hour and a day the account may send. A big campaign is spread out to stay under that, and the last
						tenth is kept for your order emails and password resets. For thousands of
						people, connect <A href='/email#email-big-lists'>a service made for big lists</A>.
					</>,
				]}
			/>
			<P>
				If you change the account’s server, address or password in Project → Email, send one more test here before the next campaign.
			</P>
		</Section>

		<Section
			id='marketing-business'
			title='Your business'
			lead='Filled in from your project. Change what isn’t right.'>
			<Terms
				rows={[
					['Business name and address', 'People see them at the bottom of every email, and on the page where they stop your messages.'],
					['Time zone', 'Every time you pick in Marketing is in this time zone.'],
					['Only send between', 'For SMS: 9 am to 9 pm unless you change it. Anything due outside these hours waits for the next morning. In another country, they count by the clock there. Emails go out at any hour.'],
					['Don’t send anyone more than one a day', 'People who got an SMS in the last 24 hours are left out of the next SMS campaign, and the same for emails.'],
					['Most SMS in a month (in Settings)', 'A campaign that would go over it can’t be sent. Leave it empty for no limit.'],
					[
						'Word before the stop link (in Settings)',
						'The short word before the link at the end of an SMS. A Bangla word there turns every SMS into a Bangla one, which holds fewer characters.',
					],
				]}
			/>
		</Section>

		<Section
			id='marketing-turn-on'
			title='Turning it on'>
			<P>
				<strong>Turn on Marketing</strong> works once each account you chose has sent a test, so the section never opens onto something that
				can’t send. Nothing goes to your customers until you send a campaign yourself.
			</P>
		</Section>

		<Section
			id='marketing-dashboard'
			title='The dashboard'
			lead='The first page of the section. Choose the last 7, 30 or 90 days at the top.'>
			<List
				items={[
					<>
						<strong>Things to do</strong>, only when there are some: a low balance, a paused campaign, or someone asking
						you to send theirs.
					</>,
					<>
						<strong>Numbers</strong>. For email: how many were sent and opened, how many people clicked a link or unsubscribed, and how
						many you can email. For SMS: how many were sent and what they cost, how many arrived (through Twilio), how many people opened a link or stopped your SMS, how many
						you can text, and the balance at BulkSMSBD and Twilio. Most say how they compare with the same number of days before.
					</>,
					<>
						<strong>Calendar</strong> and <strong>Coming up</strong>: what went out and what’s next.
					</>,
					<>
						<strong>What was sent each day</strong>, your <strong>last campaigns</strong>, the <strong>links</strong> people opened
						most, and the <strong>groups</strong> that open them.
					</>,
				]}
			/>
			<P>A new section shows two things to do instead: add your contacts, and write your first campaign.</P>
		</Section>

		<Section
			id='marketing-contacts'
			title='Contacts'
			lead='The people your campaigns go to. Each person is here once, matched by their number, then their email.'>
			<P>
				Contacts are their own list. Stopping someone’s messages or deleting them here doesn’t change your Customers page or any other
				page. These are the ways to add people:
			</P>
			<List
				items={[
					<>
						<strong>Add contact</strong>: one person, typed in.
					</>,
					<>
						<strong>Import</strong>: an Excel or CSV file, or a list you paste. See <A href='#marketing-import'>Importing a list</A>.
					</>,
					<>
						<strong>Contacts from a page</strong> (under ⋯): people who are already in this project. See{' '}
						<A href='#marketing-from-page'>Bringing people in from a page</A>.
					</>,
					<>
						<strong>Sign-up form for your website</strong> (under ⋯): visitors add themselves. See{' '}
						<A href='#marketing-sign-up'>A sign-up form on your website</A>.
					</>,
					<>
						<strong>Your own server</strong>, for developers. See <A href='#marketing-api'>From your own server</A>.
					</>,
				]}
			/>
			<P>
				Write numbers however you’re used to: 01712 345678, +880 1712-345678 and ০১৭১২৩৪৫৬৭৮ are the same person. Search and filter
				the table, tick people to put them in a group, and open one to see every campaign they were sent. ⋯ also has{' '}
				<strong>Download as CSV</strong>.
			</P>
		</Section>

		<Section
			id='marketing-import'
			title='Importing a list'
			lead='Three steps. Nothing is saved until you’ve seen what’s in it.'>
			<List
				ordered
				items={[
					<>
						<strong>Your list.</strong> Choose an Excel (.xlsx) or CSV file, or paste a list with one person on each line. Cells
						copied from Excel or Google Sheets work too.
					</>,
					<>
						<strong>Columns.</strong> MINT guesses which column is the name, the phone number and the email. Check its guess. Any
						other column, like City, can be kept as a detail to use in messages and groups.
					</>,
					<>
						<strong>Check and add.</strong> You see how many people are new, already here, twice in the list, or can’t be used and
						why. Put them in a group if you like, say if they agreed, and add them.
					</>,
				]}
			/>
			<P>
				Excel often drops the 0 at the start of a mobile number. MINT puts it back. Importing a list twice doesn’t make anyone twice:
				it fills in what’s new.
			</P>
		</Section>

		<Section
			id='marketing-from-page'
			title='Bringing people in from a page'
			lead='Customers, Leads, members: any page of this project with a phone number or an email.'>
			<P>
				Choose the page, check which field is the name, number and email, pick up to 10 more fields to keep, and say if these people
				agreed. They become contacts, and <strong>new and changed records follow by themselves within half an hour</strong>. Press{' '}
				<strong>Update now</strong> if you can’t wait.
			</P>
			<P>
				You can do this for up to 10 pages. If you stop bringing people in from one, the contacts it brought stay; new records on that
				page just won’t become contacts.
			</P>
		</Section>

		<Section
			id='marketing-sign-up'
			title='A sign-up form on your website'
			lead='Visitors leave their email or phone number, and become contacts by themselves.'>
			<P>
				In Contacts, open ⋯ and choose <strong>Sign-up form for your website</strong>, or add it in Widgets. Choose what to ask for and
				the group people go in, then put its code on your site: as a card, one line in your footer, or a button. All its options are in{' '}
				<A href='/widgets#signup'>Sign-up form</A>.
			</P>
			<P>
				People who leave an email address get an email with a button first, and are on your list once they press it. It keeps mistyped
				and made-up addresses out, which helps your emails reach the inbox. Until then they say <strong>Waiting to confirm</strong>.
			</P>
		</Section>

		<Section
			id='marketing-api'
			title='From your own server'
			lead='For developers: add people, look one up, or stop their messages, from a system of your own.'>
			<P>
				These calls need a <A href='/public-api#api-keys'>server key</A> and Marketing turned on. Never call them from a website: visitors
				would see the key. For a website, use the <A href='#marketing-sign-up'>sign-up form</A>.
			</P>
			<CodeBlock
				label='Add someone'
				code={`curl '${PUBLIC_API}/marketing/contacts?apiKey=${PROJECT_KEY}' \\
  -H "Authorization: Bearer $MINT_SERVER_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"email": "rahim@example.com", "phone": "01712345678", "name": "Rahim", "groups": ["Newsletter"], "details": {"City": "Dhaka"}, "agreed": true}'`}
			/>
			<Terms
				head={['Call', 'Does']}
				rows={[
					[<C key='a'>POST /marketing/contacts</C>, <>Adds the person, or updates them if their email or phone is already here. <C>agreed</C> is needed: true if they agreed to hear from you, false if not.</>],
					[<C key='g'>GET /marketing/contacts?email=…</C>, <>One person, by <C>email</C> or <C>phone</C>, and whether they can get SMS and email.</>],
					[<C key='s'>POST /marketing/contacts/stop</C>, <>Stops their messages. Send <C>channels: ["email"]</C> or <C>["sms"]</C> to stop just one.</>],
					[<C key='l'>GET /marketing/groups</C>, 'Your groups, with how many people are in each.'],
				]}
			/>
			<P>
				Groups and details go by the names you gave them in Marketing, and have to be there already. Someone who stopped or
				unsubscribed stays that way, whatever you send.
			</P>
		</Section>

		<Section
			id='marketing-consent'
			title='Who agreed to hear from you'
			lead='Each contact says it for SMS and for email, separately.'>
			<Terms
				head={['It says', 'What it means']}
				rows={[
					['Gets SMS', 'Campaigns go to them.'],
					['Hasn’t agreed', 'They’re kept as a contact and left out of campaigns, until you say they agreed.'],
					['Stopped', 'They pressed the stop link in an SMS, answered STOP, or someone here switched them off. No SMS campaign goes to them.'],
					['Gets email', 'Email campaigns go to them.'],
					['Waiting to confirm', 'They signed up on your website and haven’t pressed the button in the email yet. No email campaign goes to them until they do.'],
					['Unsubscribed', 'They unsubscribed, or someone here switched them off. No email campaign goes to them.'],
					['Wrong address', 'Their mail server said there’s no such address. Correct it on their page, and they get email again.'],
				]}
			/>
			<P>
				When you add people, MINT asks if they agreed to get messages from you. Say yes for customers and for people who signed up. If
				you’re not sure, choose <strong>No, or I’m not sure</strong>.
			</P>
			<Note>
				Someone who stopped or unsubscribed stays that way, even if they’re imported again, come in from a page, or are deleted and added back. You can
				switch them on again from their own page, only if they asked you to.
			</Note>
		</Section>

		<Section
			id='marketing-groups'
			title='Groups'
			lead='A group is who a campaign goes to. Someone can be in as many as you like.'>
			<P>
				There are two kinds. With <strong>I’ll put people in it</strong>, you choose who’s in it: tick them in Contacts, or pick the
				group while you import. With <strong>It fills itself</strong>, you write rules and MINT keeps it up to date.
			</P>
			<P>
				Each group shows how many people it has and how many of them can get SMS or email. <strong>Send</strong> beside it starts a
				campaign to that group.
			</P>
		</Section>

		<Section
			id='marketing-auto-groups'
			title='Groups that fill themselves'
			lead='Rules like “City is Dhaka”. Whoever fits is in the group, today and later.'>
			<P>
				Choose whether people must fit every rule or any of them, and add up to 10. A rule can look at any detail you keep, when they
				were added, where they came from, their last SMS or email, when they last opened an email or a link, or another group. The dialog counts who fits
				as you write.
			</P>
			<P>
				If a campaign is scheduled, the group is worked out when it <strong>starts</strong>, so people who joined in the meantime get
				it too.
			</P>
		</Section>

		<Section
			id='marketing-campaigns'
			title='Making a campaign'
			lead='Four steps: who, the message or email, when, check and send.'>
			<P>
				Press <strong>New campaign</strong>, and choose Email or SMS if you send both. It saves by itself as a draft, so you can leave and come back, and move between the steps
				in any order. Campaigns lists all of them: drafts, scheduled, sending, paused and sent.
			</P>
		</Section>

		<Section
			id='marketing-who'
			title='Step 1: who gets it'>
			<P>
				<strong>Everyone</strong> is all your contacts who can get it. <strong>Some groups</strong> lets you pick one or more; someone
				in two of them still gets it once. <strong>Leave a group out</strong> keeps people out, like those who already bought.
			</P>
			<P>
				The box beside it says how many people that is, and who’s left out and why: no number or email, hasn’t agreed, stopped or
				unsubscribed, a country you don’t send to, or got one in the last 24 hours.
			</P>
		</Section>

		<Section
			id='marketing-message'
			title='Step 2: an SMS'
			lead='Write in Bangla or English. The phone shows it as people will get it.'>
			<List
				items={[
					<>
						<strong>Add their name</strong> puts each person’s own name in. See{' '}
						<A href='#marketing-details'>Names and other details</A>.
					</>,
					<>
						<strong>Use a saved message</strong> starts from one of yours, or from a ready-made one in Bangla or English.
					</>,
					<>
						<strong>Paste a web address</strong> starting with https:// and it’s sent as a short link. You’ll see how many people
						opened it.
					</>,
					<>
						<strong>Send me a test</strong> sends one real SMS to your phone, exactly as people get it.
					</>,
				]}
			/>
			<P>
				A line to stop your messages is added to the end by itself. It’s in the preview and in the count. If it differs between your
				countries, choose one under the phone to see it. Say who you are in the message: people see a number, not your name, unless your
				sender is a name.
			</P>
		</Section>

		<Section
			id='marketing-email-campaign'
			title='Step 2: an email'
			lead='Choose how to start, then write the subject and change the email.'>
			<List
				ordered
				items={[
					<>
						<strong>Start</strong> from a quick email, a ready design, one of your saved emails, or blank. They’re the same ways as in{' '}
						<A href='#marketing-emails'>Saved emails</A>. The campaign gets its own copy, so changing it doesn’t change your saved one.
					</>,
					<>
						<strong>Subject:</strong> what people see first. Phones show about 40 characters of it. You can add their name.
					</>,
					<>
						<strong>Preview line:</strong> the words the inbox shows after the subject. Left empty, it shows the first words of the email.
					</>,
					<>
						<strong>Edit the email</strong> opens <A href='#marketing-designer'>the designer</A>. Press Done to come back here.
					</>,
					<>
						<strong>See it as they do</strong> shows it with a real contact’s name, and <strong>Send me a test</strong> sends it to you.
						Open it on your phone before it goes to everyone.
					</>,
				]}
			/>
			<P>
				<strong>Save as a template</strong> keeps the email to use again. <strong>Start from another</strong> puts a different one in its
				place.
			</P>
			<Note>If someone else changes the same campaign while you have it open, MINT asks you which of the two to keep.</Note>
		</Section>

		<Section
			id='marketing-details'
			title='Names and other details'>
			<P>
				Press <strong>Add their name</strong> and choose first name, full name, or any detail you keep, like City. It’s written as{' '}
				<em>{'{{firstName|there}}'}</em>: the word after the line is used for people who don’t have one, so “Hi{' '}
				{'{{firstName|there}}'}” becomes “Hi Nadia” or “Hi there”. Change that word to anything you like.
			</P>
			<P>First names skip Md., Mr, Dr and the like, so Md. Rahim Uddin is “Rahim”.</P>
		</Section>

		<Section
			id='marketing-count'
			title='How SMS are counted'
			lead='A phone network bills by the SMS, and a long message is several SMS.'>
			<Terms
				head={['Your message', 'How much fits']}
				rows={[
					['English letters and plain signs', '160 characters in one SMS. In a longer message, 153 in each.'],
					['Bangla, or any special sign or emoji', '70 characters in one SMS. In a longer message, 67 in each.'],
				]}
			/>
			<P>
				One special sign is enough to turn an English message into the 70 kind. The usual ones are curly quotes (“ ” ’), long dashes and
				৳. MINT spots them, and <strong>Use plain signs</strong> swaps them in one press.
			</P>
			<P>
				Under the box you see words, characters, and how many SMS each person’s message is. The Check step counts again with everyone’s
				real name in it, so the total there is the exact one. The most is 6 SMS for one message.
			</P>
		</Section>

		<Section
			id='marketing-when'
			title='Step 3: when it goes out'>
			<P>
				<strong>Now</strong> sends as soon as you press Send, with a minute to undo it. <strong>Later</strong> is any day and time in the
				next year, in your project’s time zone.
			</P>
			<P>
				An SMS outside your sending hours is moved to the next morning, and the page tells you so. A big campaign that isn’t done when the
				hours end carries on the next morning.
			</P>
			<P>
				Emails go out at any hour. A big one takes a while, because your email account may only send so many an hour. The last step says
				about when the last one goes out.
			</P>
		</Section>

		<Section
			id='marketing-check'
			title='Step 4: check and send'
			lead='Everything on one page before anyone gets it.'>
			<P>
				You see how many people get it and who’s left out, what you’re sending, when it starts and about when it’s done. If something’s
				missing, like a [blank] still in the text or a button that goes nowhere, it says what, with a button that takes you there.
			</P>
			<P>
				For an email, it also tells you if your address may land in spam, and what to add.
			</P>
			<P>
				For SMS, it shows how many there are in all, about what they cost, and your balance, for each country if there’s more than one. The cost is worked out from the prices in Settings. The gateway’s own bill is the real one. For over 1,000 people, you type
				the number of people before it sends.
			</P>
		</Section>

		<Section
			id='marketing-report'
			title='The report of an SMS'
			lead='Open a campaign to see how it’s going, or how it went.'>
			<Terms
				head={['Number', 'What it means']}
				rows={[
					['Sent', 'The gateway took the SMS.'],
					['Delivered', 'The phone network says it arrived. Only Twilio tells MINT this; through BulkSMSBD or a company you connected yourself, an SMS stays at Sent. It can take some minutes, or longer if a phone is off.'],
					['Not delivered', 'Twilio took it, and it didn’t arrive. The reasons are below: a phone that was off, a number that’s gone, or a network that blocked it. Twilio may still charge for it.'],
					['Opened a link', 'People who opened a link in the message. Previews made by phones and apps aren’t counted.'],
					['Stopped your SMS', 'People who used the stop link, or answered STOP, after this campaign.'],
					['Didn’t go', 'With the reasons below, in words: a wrong number, or a message that got too long with someone’s name in it.'],
					[
						'Not sure',
						'The gateway didn’t answer, so MINT can’t tell if these went out. They’re never sent again by themselves, so nobody gets it twice. The gateway’s own panel shows if they did.',
					],
				]}
			/>
			<P>
				Press a number to see the people behind it. <strong>Send a copy</strong> makes a new draft with the same message and groups.
			</P>
		</Section>

		<Section
			id='marketing-email-report'
			title='The report of an email'
			lead='The same page, with what emails can tell you.'>
			<Terms
				head={['Number', 'What it means']}
				rows={[
					['Sent', 'Your email account took the email. A few can still come back later, to that account’s own inbox.'],
					['Opened', 'About right, never exact. Some apps, like Apple Mail, open every email by themselves, and others hide it.'],
					['Clicked a link', 'People who pressed a link or button. This one is sure. Below it, each link has its own count.'],
					['Unsubscribed', 'People who unsubscribed from this email.'],
					['Didn’t go', 'With the reasons below. If there’s no such address, that contact is marked Wrong address and left out from then on.'],
					['Not sure', 'Your email server stopped answering partway, so MINT can’t tell if these went out. They’re never sent again by themselves, so nobody gets it twice.'],
				]}
			/>
			<P>
				<strong>See the email</strong> shows it as it was sent. <strong>Send a copy</strong> makes a new draft with the same email and
				groups.
			</P>
		</Section>

		<Section
			id='marketing-paused'
			title='Paused and stopped campaigns'>
			<P>
				You can <strong>pause</strong> a campaign that’s waiting or sending, and carry it on later: it goes on from where it was, and nobody
				gets it twice. <strong>Stop</strong> ends it; what was sent stays sent.
			</P>
			<P>MINT pauses one by itself, tells you why and notifies you when:</P>
			<List
				items={[
					'your balance at the gateway runs out,',
					'your key or sender stops working, or isn’t registered yet,',
					'the gateway doesn’t answer for a while,',
					'your email server turns emails down, or doesn’t answer for a while,',
					'your email account hasn’t let MINT send for a day,',
					'one in ten of the first 200 or more fail,',
					'your monthly SMS limit is reached,',
					'or Marketing is turned off.',
				]}
			/>
			<P>Fix what it says, then press Carry on.</P>
			<P>
				Reaching your email account’s limit for the hour or the day isn’t a problem: the campaign says so, waits, and carries on by itself.
			</P>
		</Section>

		<Section
			id='marketing-calendar'
			title='The calendar'
			lead='What went out, and what’s coming, by month or week.'>
			<P>
				Press a day to start a campaign on it, and a campaign to open it. On a computer, drag a draft or a scheduled campaign to another
				day; it keeps its time. If you send both,
				emails and SMS have their own colour and drafts have a dashed line. On a phone it’s a list, and you move one from its own page.
			</P>
		</Section>

		<Section
			id='marketing-saved'
			title='Saved messages'
			lead='Messages you use again and again.'>
			<P>
				Write one here, or press <strong>Save this message</strong> while you make a campaign. Below yours are ready-made ones for offers,
				new arrivals, Eid, holidays and more, in Bangla and English: press <strong>Use this</strong>, change the parts in [brackets], and
				save it as yours. MINT won’t send one with a blank like [shop name] still in it.
			</P>
		</Section>

		<Section
			id='marketing-emails'
			title='Saved emails'
			lead='For projects that send email. Marketing → Templates keeps your emails, ready to use again.'>
			<P>Press <strong>New email</strong> and choose how to start:</P>
			<Terms
				rows={[
					['Quick email', 'Type a subject, a heading and your message. Add a picture and a button if you like. Your logo, colours and footer are added for you.'],
					['A ready design', 'Twelve of them, in English and Bangla: an offer, new arrivals, a newsletter, an event, Eid, Pohela Boishakh, New Year, thank you, a reminder, we miss you, welcome and news. Change the parts in [brackets].'],
					['One of yours', 'Starts from a copy, so the first one stays as it is.'],
					['Blank', 'Your logo, a heading and some text.'],
				]}
			/>
			<P>
				However you start, you can change everything in <A href='#marketing-designer'>the designer</A>.
			</P>
		</Section>

		<Section
			id='marketing-designer'
			title='Designing an email'
			lead='You write on the email itself. It saves by itself as you go.'>
			<List
				items={[
					<>
						<strong>Change words:</strong> click them and type. The bar above makes them bold, a list, a link or another colour.
					</>,
					<>
						<strong>Add their name:</strong> it shows as a small label, and each person gets their own name there. Click the label to write
						what people whose name you don’t know should see, like “there”.
					</>,
					<>
						<strong>Add something:</strong> drag it from the left to where you want it. A blue line shows where it lands. Or click it, and it
						goes under what you picked.
					</>,
					<>
						<strong>Move or copy:</strong> click a block and use the small buttons on it, or drag it by its handle.
					</>,
					<>
						<strong>Side by side:</strong> drag in two or three columns and put blocks in them. On a phone they go under each other.
					</>,
					<>
						<strong>Pictures:</strong> pick one from your images or upload it. Write what it shows, because many people’s email hides pictures
						until they press a button.
					</>,
					<>
						<strong>Products:</strong> if your project is a store, choose them from it. The email keeps the price of that moment, so choose
						them again if a price changes before you send.
					</>,
					<>
						<strong>Undo:</strong> the arrows at the top, or Ctrl+Z (⌘Z on a Mac).
					</>,
				]}
			/>
			<P>
				On the right you change what you picked. Click beside the email to change its font, width and colours for this email only. A colour
				from your brand, or its light tint, changes along when you change your brand.
			</P>
			<Note>
				If someone else changes the same email while you have it open, MINT asks you which of the two to keep. On a phone, <strong>Add</strong>{' '}
				and the settings open from the bottom.
			</Note>
		</Section>

		<Section
			id='marketing-email-preview'
			title='Preview and test'
			lead='The email itself, as it will be sent: on a computer, on a phone, or as plain text.'>
			<P>
				Choose one of your contacts to see it with their name. Beside it is what’s missing. <strong>To do before you send</strong> has to be
				fixed, like a button that goes nowhere or a [blank] still in the text. <strong>Worth a look</strong> is advice. Press{' '}
				<strong>Show me</strong> to go to the block it’s about.
			</P>
			<P>
				Send yourself a test too, and open it on your phone. Gmail, Outlook and other apps each show an email a little differently.
			</P>
		</Section>

		<Section
			id='marketing-brand'
			title='Your brand in emails'
			lead='Marketing → Templates → Brand. Set it once, and every email comes in your look.'>
			<Terms
				rows={[
					['Logo and colours', 'They start as your project’s own email design. Change only what you want different here. Reset takes the project’s back.'],
					['Your website', 'Where the logo goes, and where new buttons go until you change them.'],
					['Your product page (stores)', 'The address of one product on your website, with {id} or {slug} where the product’s own part is. With it, products you pick get their link.'],
					['Your social pages', 'Put into the social links block for you.'],
					['Footer', 'Your business name and address, why people get the email, and the unsubscribe link. Every email ends with these.'],
				]}
			/>
			<P>
				Saved emails follow your brand too, except for colours you changed in one of them.
			</P>
		</Section>

		<Section
			id='marketing-stop'
			title='How people stop your SMS'
			lead='A line at the end of the SMS says how. You can’t take it out.'>
			<Terms
				head={['Where', 'What the SMS ends with']}
				rows={[
					['Bangladesh, and most countries', 'A short stop link. People there often can’t answer these SMS, so “reply STOP” wouldn’t work.'],
					['The US and Canada. Also the UK and Australia, if your number is from that country', <>“Reply STOP to opt out”. See <A href='#marketing-replies'>People who answer STOP</A>.</>],
					['India, Malaysia, the UAE and Saudi Arabia', 'Nothing, because the phone networks there block links. Only send to people who asked for your messages, and switch off anyone who tells you to stop.'],
				]}
			/>
			<P>
				The link opens a small page with your business name, in
				Bangla and English, with one button. After that they’re left out of every SMS campaign from this project, including one that’s
				already on its way. The same page lets them change their mind.
			</P>
			<P>
				It only stops campaigns. Messages about something they ordered, like the ones your store sends, aren’t touched. The links keep
				working if you turn Marketing off or remove it.
			</P>
		</Section>

		<Section
			id='marketing-replies'
			title='People who answer STOP'
			lead='For numbers and Messaging Services from Twilio.'>
			<P>
				When someone answers STOP, Twilio blocks them at once, and MINT marks them <strong>Stopped</strong> so no campaign counts them
				again. If they answer START later, they get your SMS again. START doesn’t undo it when you switched them off yourself.
			</P>
			<P>
				For this, Twilio has to pass answers on to MINT. MINT sets that up by itself when you connect a number nothing else uses. If
				answers already go somewhere else, MINT leaves that alone and asks you first: <strong>Send answers to Mint</strong> replaces the
				other address, so whatever reads your answers today stops getting them.
			</P>
			<P>MINT only looks for STOP and START. It doesn’t show you what else people write; that’s in the Twilio Console.</P>
		</Section>

		<Section
			id='marketing-unsubscribe'
			title='How people unsubscribe from your emails'
			lead='Every campaign email has an unsubscribe link at the bottom. You can’t take it out.'>
			<P>
				The link opens a small page with your business name and one button. Gmail and other apps can also show their own{' '}
				<strong>Unsubscribe</strong> button beside your name, and that works in one press.
			</P>
			<P>
				After that they’re left out of every email campaign from this project, including one that’s already on its way. The page lets them
				change their mind. It doesn’t touch SMS, or emails about something they ordered.
			</P>
			<Note>
				Don’t worry when people leave. Someone who can’t find the way out presses “Report spam” instead, and that makes your emails land in
				spam for everyone.
			</Note>
		</Section>

		<Section
			id='marketing-settings'
			title='Settings'
			lead='The same things as in set-up, to change later.'>
			<P>
				Your email account with a test, its limits and whether it reaches the inbox; your SMS accounts with their countries, balances, prices and a
				test; your business and your sending hours. Add email or SMS here if you started with one of them. After you change an
				account, a key or the sender, send one more test before the next campaign.
			</P>
		</Section>

		<Section
			id='marketing-roles'
			title='Who can do what'
			lead='Three permissions, given to a role in your organization.'>
			<Terms
				head={['Permission', 'What it allows']}
				rows={[
					['See marketing', 'The dashboard, campaigns, contacts and their results.'],
					['Write campaigns', 'Prepare campaigns, and add or change contacts and groups.'],
					['Send campaigns', 'Send and schedule campaigns. SMS cost the business money.'],
				]}
			/>
			<P>
				People who manage the project have all three. Someone who can write but not send presses <strong>Ask to send it</strong> on the
				last step, and those who can send get a notification. Setting Marketing up needs Build or Manage projects. See{' '}
				<A href='/organization#roles'>roles</A>.
			</P>
		</Section>

		<Section
			id='marketing-remove'
			title='Turning it off or removing it'
			lead='From the Widgets page, or the bottom of Marketing → Settings.'>
			<Terms
				head={['Choice', 'What happens']}
				rows={[
					['Turn off', 'The section goes from the sidebar and nothing is sent. Scheduled campaigns are paused. Turn it on again any time.'],
					['Remove', 'Scheduled campaigns are cancelled. Contacts, past campaigns and who stopped are kept in case you add it again.'],
					[
						'Delete all marketing data',
						'Offered after you remove it. Every contact, group, campaign and report goes for good, with the list of who stopped, and the links in messages you already sent stop working.',
					],
				]}
			/>
			<P>Both of the first two name the campaigns they’d stop before you press the button.</P>
		</Section>
	</Guide>
);

export default Marketing;
