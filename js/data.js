/* LLDWORLD content: agents, prototypes and palette. Edit here to change what the site shows. */
window.LLD = window.LLD || {};
LLD.C = {cobalt:'#1b2cff', lime:'#d4ff3f', ink:'#0b0c10', paper:'#f4f5f7', coral:'#ff6a3d', mint:'#2fd5a5', sky:'#7fb2ff', white:'#ffffff'};

/* Optional media: drop files into assets/ (for example from Higgsfield) and name them here.
   Any slot left null falls back to the procedural art drawn in art.js. */
LLD.MEDIA = {heroLoop:null, agentPortraits:{}, protoCovers:{}};

LLD.AGENTS = [
 {id:'nova', name:'Nova', cat:'Business', field:'Retail', job:'Customer support', color:'#1b2cff', seed:3,
  blurb:'Answers customers in seconds, tracks orders and handles returns, and hands tricky cases to your team with the whole story attached.',
  skills:['Answer FAQs','Track orders','Handle returns','Hand off to a human'], channels:['Website chat','WhatsApp','Email'], langs:['English','Hindi','Tamil'],
  chat:[['Where is my order?','It left our warehouse yesterday and should reach you on Friday. Want the tracking link?'],
        ['Can I return it?','Yes, within 30 days. I can start the return now and email you a pickup slot.'],
        ['I want a person','Of course. I have passed this chat to our team, and someone will reply here shortly.']]},
 {id:'atlas', name:'Atlas', cat:'Business', field:'Software', job:'Sales assistant', color:'#0b0c10', seed:7,
  blurb:'Learns what a visitor needs, recommends the right plan and books a demo with your sales team while interest is high.',
  skills:['Recommend plans','Compare options','Share offers','Book demos'], channels:['Website chat','Email'], langs:['English','Spanish'],
  chat:[['Which plan fits a team of 8?','The Team plan fits best: shared workspaces and priority support for up to 10 people.'],
        ['Any discount?','There is a launch offer this month. I can apply it at checkout.'],
        ['Can I see a demo?','Sure. I have 11 am and 4 pm tomorrow. Which works for you?']]},
 {id:'mira', name:'Mira', cat:'Business', field:'Health', job:'Clinic booking', color:'#2fd5a5', seed:11,
  blurb:'Books, moves and reminds patients about appointments around the clock, and keeps the front desk free for people in the room.',
  skills:['Show free slots','Book and reschedule','Send reminders','Collect details'], channels:['WhatsApp','Phone line','Website chat'], langs:['English','Hindi','Telugu'],
  chat:[['I need to see a dentist','I can help. Do you prefer a morning or an afternoon slot?'],
        ['Morning, this week','Thursday at 10:30 am is free with Dr Rao. Shall I book it?'],
        ['Yes please','Booked. I will remind you on Wednesday evening and an hour before.']]},
 {id:'juno', name:'Juno', cat:'Business', field:'Hospitality', job:'Table reservations', color:'#ff6a3d', seed:5,
  blurb:'Takes bookings, special requests and waitlists for a restaurant, and confirms every table by message.',
  skills:['Take bookings','Manage the waitlist','Note allergies','Confirm by message'], channels:['WhatsApp','Phone line','Website chat'], langs:['English','Hindi'],
  chat:[['Table for 4 tonight?','I have 7:30 pm or 9 pm tonight. Indoor or on the terrace?'],
        ['7:30, terrace','Done: four people at 7:30 pm on the terrace. Any allergies I should note?'],
        ['One nut allergy','Noted for the kitchen. See you tonight.']]},
 {id:'orbit', name:'Orbit', cat:'Business', field:'Real estate', job:'Lead qualifier', color:'#7fb2ff', seed:13,
  blurb:'Chats with every enquiry, finds the serious buyers and books viewings straight into your agents’ calendars.',
  skills:['Ask key questions','Score leads','Book viewings','Update the CRM'], channels:['Website chat','WhatsApp','Email'], langs:['English','Arabic'],
  chat:[['Is the 2-bed still available?','It is. Are you looking to buy or rent, and by when?'],
        ['Buy, within 3 months','Great. Would you like a viewing this Saturday at 11 am or 3 pm?'],
        ['11 am','Booked. Priya from our team will meet you at the flat.']]},
 {id:'volt', name:'Volt', cat:'Business', field:'IT', job:'IT helpdesk', color:'#d4ff3f', seed:17,
  blurb:'Fixes the everyday IT problems, resets access and opens tickets with full details when a human is needed.',
  skills:['Reset access','Fix common issues','Open tickets','Explain policies'], channels:['Slack','Email','Website chat'], langs:['English'],
  chat:[['My laptop will not connect to wifi','Let us fix it. Turn wifi off and on, then pick the Office-5G network. Did that work?'],
        ['Still not working','I have opened a ticket with your device details. IT will call you within the hour.'],
        ['Thanks','You are welcome. I will message you when the ticket moves.']]},
 {id:'pixel', name:'Pixel', cat:'Business', field:'Retail', job:'Style advisor', color:'#ff6a3d', seed:19,
  blurb:'Helps shoppers find the right size and style, builds outfits from your catalogue and keeps baskets moving.',
  skills:['Suggest outfits','Find sizes','Check stock','Bundle offers'], channels:['Website chat','Mobile app'], langs:['English','Hindi','Spanish'],
  chat:[['Need a jacket for a wedding','Lovely. Light linen or a dark wool blend? And what size do you usually wear?'],
        ['Linen, size M','The sand linen blazer is in stock in M. It pairs well with our white trousers.'],
        ['Add both','Added. Your basket gets free delivery now.']]},
 {id:'lumi', name:'Lumi', cat:'Personal', field:'Productivity', job:'Daily planner', color:'#1b2cff', seed:23,
  blurb:'Plans your day around what matters, protects focus time and nudges you before things slip.',
  skills:['Plan my day','Block focus time','Send reminders','Weekly review'], channels:['Mobile app','WhatsApp'], langs:['English','Hindi'],
  chat:[['What is on today?','Three meetings, gym at 6 pm and two tasks due. Your best focus time is 10 am to noon.'],
        ['Move gym to tomorrow','Moved. Tomorrow at 6 pm is your gym slot, and today ends at 5:30.'],
        ['Remind me to call Mom','I will remind you at 7 pm to call Mom.']]},
 {id:'echo', name:'Echo', cat:'Personal', field:'Productivity', job:'Inbox helper', color:'#0b0c10', seed:29,
  blurb:'Reads the pile so you do not have to: what needs you, what can wait, and replies drafted for you to approve.',
  skills:['Summarise email','Draft replies','Flag what matters','Clear clutter'], channels:['Email','Mobile app'], langs:['English','Spanish'],
  chat:[['Anything important?','Two things need you: an invoice due Friday and a meeting change from Priya.'],
        ['Draft a reply to Priya','Draft: “Thanks Priya, the new time works for me.” Want to send it?'],
        ['Clear newsletters','I filed 14 newsletters. Shall I unsubscribe from the ones you never open?']]},
 {id:'kite', name:'Kite', cat:'Personal', field:'Travel', job:'Travel planner', color:'#7fb2ff', seed:31,
  blurb:'Turns “a weekend somewhere warm” into a plan: where to stay, what to do and what to pack.',
  skills:['Find flights','Plan the trip','Track bookings','Packing lists'], channels:['Mobile app','WhatsApp','Email'], langs:['English','Hindi','Arabic'],
  chat:[['Weekend in Goa?','Beach on Saturday, the old quarter on Sunday morning and a sunset cruise. Want stays?'],
        ['Near the beach','Three stays within a five-minute walk. The second has the best reviews.'],
        ['What to pack?','Light clothes, sunscreen, sandals, a hat and a light jacket for the cruise.']]},
 {id:'sage', name:'Sage', cat:'Personal', field:'Learning', job:'Study buddy', color:'#2fd5a5', seed:37,
  blurb:'Explains any topic simply, quizzes you until it sticks and keeps a study plan you can actually follow.',
  skills:['Explain topics','Quiz me','Study plans','Track progress'], channels:['Mobile app','Website chat'], langs:['English','Hindi','Telugu','Tamil'],
  chat:[['Explain photosynthesis simply','Plants use sunlight to turn water and carbon dioxide into sugar, and release oxygen.'],
        ['Quiz me','Which gas do plants release during photosynthesis?'],
        ['Oxygen','Correct, three in a row. Ready for a harder one?']]},
 {id:'haven', name:'Haven', cat:'Personal', field:'Home', job:'Home and bills', color:'#d4ff3f', seed:41,
  blurb:'Keeps the house running: bills before they are due, renewals, repairs and the weekly shop.',
  skills:['Track bills','Renewal alerts','Book repairs','Shopping lists'], channels:['WhatsApp','Mobile app'], langs:['English','Hindi','Tamil'],
  chat:[['Any bills this week?','Electricity is due on Thursday and the internet renews on Saturday.'],
        ['The tap is leaking','I found two plumbers nearby with slots tomorrow morning. Want me to book one?'],
        ['Add milk to the list','Added milk. Your list has six items now.']]}
];

LLD.PROTOS = [
 {id:'pulse', name:'Pulse', type:'Business', kind:'Live analytics dashboard', color:'#1b2cff', blurb:'Real-time numbers, a streaming chart and switchable ranges.'},
 {id:'flow', name:'Flow', type:'Business', kind:'Drag-and-drop task board', color:'#0b0c10', blurb:'Move cards between columns, add tasks, keep your board.'},
 {id:'slot', name:'Slot', type:'Business', kind:'Booking calendar', color:'#2fd5a5', blurb:'Pick a service, a date and a free time, then confirm.'},
 {id:'route', name:'Route', type:'Business', kind:'Delivery tracker', color:'#ff6a3d', blurb:'Watch a courier move across the map with a live arrival time.'},
 {id:'forma', name:'Forma', type:'Business', kind:'Form builder', color:'#7fb2ff', blurb:'Add, order and remove fields and see the form build itself.'},
 {id:'aura', name:'Aura', type:'Commerce', kind:'Product page with cart', color:'#ff6a3d', blurb:'Tilt the product, pick a colour and size, fill a cart.'},
 {id:'ledger', name:'Ledger', type:'Personal', kind:'Budget planner', color:'#d4ff3f', blurb:'Slide your spending and watch the month rebalance.'},
 {id:'tutor', name:'Tutor', type:'Personal', kind:'Quiz and flashcards', color:'#2fd5a5', blurb:'Answer, score and track a streak with instant feedback.'},
 {id:'chord', name:'Chord', type:'Creative', kind:'Music player', color:'#1b2cff', blurb:'A playlist with a reactive visualiser and queue.'},
 {id:'lens', name:'Lens', type:'Creative', kind:'Photo editor', color:'#0b0c10', blurb:'Presets, sliders and a draggable before-and-after split.'}
];

LLD.TONES = {friendly:{name:'Friendly',open:(n,r)=>`Hi there, I’m ${n}! I’m your ${r.toLowerCase()}. How can I help today?`},
 professional:{name:'Professional',open:(n,r)=>`Hello, this is ${n}, your ${r.toLowerCase()}. How may I assist you?`},
 playful:{name:'Playful',open:(n,r)=>`Hey hey, ${n} here, your ${r.toLowerCase()}. What are we sorting out today?`}};
LLD.CHANNELS = ['Website chat','WhatsApp','Email','Mobile app','Phone line','Slack'];
LLD.LANGS = ['English','Hindi','Telugu','Tamil','Spanish','Arabic'];
LLD.SWATCHES = ['#1b2cff','#ff6a3d','#2fd5a5','#7fb2ff','#0b0c10','#d4ff3f'];

/* Lines of work. Every agent and prototype belongs to one, which drives browsing by type. */
LLD.INDUSTRIES = [
 {id:'retail', name:'Retail and e-commerce', short:'Retail', color:'#ff6a3d', line:'Shops and online stores that want faster answers and fuller baskets.'},
 {id:'food', name:'Restaurants and cafés', short:'Restaurants', color:'#d4ff3f', line:'Tables, orders and reviews handled while the kitchen stays busy.'},
 {id:'health', name:'Clinics and healthcare', short:'Clinics', color:'#2fd5a5', line:'Bookings, intake and reminders so the front desk can look after people.'},
 {id:'estate', name:'Real estate', short:'Real estate', color:'#7fb2ff', line:'Enquiries qualified, viewings booked and tenants looked after.'},
 {id:'edu', name:'Education and coaching', short:'Education', color:'#1b2cff', line:'Admissions, homework help and parent updates for schools and coaching centres.'},
 {id:'finance', name:'Finance and accounting', short:'Finance', color:'#0b0c10', line:'Invoices chased, receipts sorted and numbers made easy to read.'},
 {id:'legal', name:'Legal', short:'Legal', color:'#1b2cff', line:'Client intake and deadlines kept in order for firms and solo lawyers.'},
 {id:'travel', name:'Travel and hotels', short:'Travel', color:'#7fb2ff', line:'Trip enquiries, seats and guest requests answered at any hour.'},
 {id:'creators', name:'Creators and media', short:'Creators', color:'#ff6a3d', line:'Plans, posts and comments for people who make things online.'},
 {id:'services', name:'Salons, gyms and local services', short:'Local services', color:'#2fd5a5', line:'Appointments, memberships and repair jobs booked without phone tag.'},
 {id:'tech', name:'Tech and software', short:'Tech', color:'#0b0c10', line:'Sales, support and internal IT for software teams.'},
 {id:'personal', name:'Personal life', short:'Personal', color:'#d4ff3f', line:'Assistants that plan your day, clear your inbox and run the house.'}
];
LLD.IND = Object.fromEntries(LLD.INDUSTRIES.map(i=>[i.id,i]));

const _ag=(id,name,cat,ind,job,color,seed,blurb,skills,channels,langs,chat)=>({id,name,cat,ind,job,color,seed,blurb,skills,channels,langs,chat});
LLD.AGENTS.push(
 _ag('tally','Tally','Business','retail','Stock keeper','#0b0c10',43,'Watches stock across your store and site, warns you before best sellers run out and drafts reorders for you to approve.',['Low-stock alerts','Draft reorders','Answer stock questions','Weekly stock report'],['Slack','Email','WhatsApp'],['English','Hindi'],
  [['How many blue tees left?','There are 14 in M and 3 in L. At this week’s pace, L runs out on Sunday.'],['Reorder L','I drafted an order for 40 in L from your usual supplier. Approve it?'],['Yes','Sent for approval to your manager. I’ll tell you when it’s confirmed.']]),
 _ag('basil','Basil','Business','food','Order taker','#2fd5a5',47,'Takes orders on WhatsApp and your site, upsells sides, and sends clean tickets straight to the kitchen.',['Take orders','Suggest add-ons','Send to kitchen','Share order status'],['WhatsApp','Website chat','Phone line'],['English','Hindi','Telugu'],
  [['Two paneer wraps please','Got it, two paneer wraps. Would you like fries or a cold coffee with that?'],['Add a cold coffee','Added. Pickup in 15 minutes or delivery in 35?'],['Pickup','Your order is with the kitchen. I’ll message you when it’s ready.']]),
 _ag('fern','Fern','Business','food','Review replies','#d4ff3f',53,'Reads every new review, drafts a warm reply in your voice and flags the unhappy ones to the manager.',['Draft review replies','Spot complaints','Weekly mood report','Thank regulars'],['Email','Slack'],['English','Spanish'],
  [['Any new reviews?','Five new reviews today: four happy, one about a slow Saturday service.'],['Draft a reply to that one','Draft: “Sorry Saturday was slow. We’ve added a server for weekends and would love to have you back.”'],['Good, flag it','Flagged for the manager with the reply ready to post.']]),
 _ag('iris','Iris','Business','health','Patient intake','#7fb2ff',59,'Collects details, history forms and insurance information before the visit, so appointments start on time.',['Pre-visit forms','Collect insurance details','Answer visit questions','Send directions'],['WhatsApp','Website chat','Email'],['English','Hindi','Tamil'],
  [['I have a visit tomorrow','Welcome. Can you fill a short form before you come? It takes about three minutes.'],['Where is the clinic?','We’re on the first floor above the pharmacy. I’ve sent you a map pin.'],['Do I bring anything?','Please bring an ID and any recent reports. That’s all.']]),
 _ag('remy','Remy','Business','health','Pharmacy refills','#2fd5a5',61,'Reminds customers when a refill is due, takes repeat orders and tells them when it’s ready to collect.',['Refill reminders','Repeat orders','Ready-to-collect alerts','Store hours'],['WhatsApp','Phone line'],['English','Hindi','Telugu'],
  [['Is my refill ready?','It’s being packed now and will be ready by 5 pm today.'],['Can you deliver?','Yes, home delivery is free above ₹500. Shall I send it this evening?'],['Yes please','Booked for 7 pm. You’ll get a message when it leaves.']]),
 _ag('haus','Haus','Business','estate','Viewing scheduler','#ff6a3d',67,'Matches buyers to homes, offers viewing slots that suit both sides and sends reminders and directions.',['Match listings','Offer viewing slots','Send reminders','Collect feedback'],['WhatsApp','Email','Website chat'],['English','Arabic','Hindi'],
  [['3-bed near the metro?','Two fit: one in Banjara Hills and one in Madhapur. Want photos?'],['Book Madhapur','Saturday 11 am or Sunday 4 pm?'],['Sunday','Booked for Sunday at 4 pm. I’ll send directions on the day.']]),
 _ag('rook','Rook','Business','estate','Tenant helpdesk','#0b0c10',71,'Answers tenants, logs repair requests with photos and sends friendly rent reminders before the due date.',['Log repairs','Rent reminders','Answer lease questions','Book contractors'],['WhatsApp','Mobile app','Email'],['English','Hindi'],
  [['The geyser stopped working','Sorry about that. Can you send a photo? I’ll log it for the plumber.'],['Sent','Logged. A plumber can come tomorrow between 10 and 12. Does that work?'],['Yes','Booked. I’ll remind you in the morning.']]),
 _ag('quill','Quill','Business','edu','Admissions helper','#1b2cff',73,'Answers parent and student questions about courses, fees and dates, and books campus visits.',['Course questions','Fees and dates','Book campus visits','Collect applications'],['Website chat','WhatsApp','Email'],['English','Hindi','Telugu','Tamil'],
  [['When do admissions open?','Admissions for the June batch open on 1 March. Want a reminder?'],['What are the fees?','The fee sheet is ready to send. Shall I email it to you?'],['Can we visit?','Saturday campus tours run at 10 am and 2 pm. Which one?']]),
 _ag('owl','Owl','Business','edu','Homework helper','#7fb2ff',79,'Helps students of a coaching centre with practice questions after hours, and tells teachers who is stuck.',['Explain steps','Practice questions','Track weak topics','Alert teachers'],['Mobile app','WhatsApp'],['English','Hindi','Telugu'],
  [['Stuck on question 4','Let’s do it step by step. What do you get when you expand the bracket?'],['2x + 6','Exactly. Now subtract 6 from both sides. What’s left?'],['Got it, x = 3','Correct. I’ll give you one more like it.']]),
 _ag('bell','Bell','Business','edu','Parent updates','#d4ff3f',83,'Sends parents attendance, test scores and event reminders in their language, and answers their questions.',['Attendance alerts','Share test scores','Event reminders','Answer parents'],['WhatsApp','Email'],['English','Hindi','Tamil','Telugu'],
  [['How did Arjun do in the test?','He scored 42 out of 50 in maths, up from 35 last month.'],['When is the PTM?','The parent-teacher meeting is this Saturday at 10 am.'],['Remind me','I’ll remind you on Friday evening.']]),
 _ag('penny','Penny','Business','finance','Invoice chaser','#0b0c10',89,'Sends invoices, follows up politely when they’re late and tells you who has paid each morning.',['Send invoices','Polite follow-ups','Payment status','Morning cash summary'],['Email','WhatsApp'],['English','Hindi'],
  [['Who hasn’t paid?','Three invoices are past due, the oldest from Sharma Traders, 12 days late.'],['Send a reminder','I drafted a friendly reminder for Sharma Traders. Send it now?'],['Send','Sent. I’ll check again on Thursday.']]),
 _ag('abacus','Abacus','Business','finance','Receipt sorter','#7fb2ff',97,'Reads receipts and bills, sorts them into the right categories and keeps your books ready for the accountant.',['Read receipts','Sort expenses','Spot duplicates','Month-end pack'],['WhatsApp','Email','Mobile app'],['English','Hindi'],
  [['Here’s a fuel bill','Logged as travel, ₹2,140 on 9 December.'],['Any duplicates this month?','One: the same printer invoice was sent twice. I kept one.'],['Prepare month end','Your December pack is ready for your accountant.']]),
 _ag('brief','Brief','Business','legal','Client intake','#1b2cff',101,'Asks new clients the right first questions, collects documents and books a consultation with the right lawyer.',['Intake questions','Collect documents','Book consultations','Conflict check prompts'],['Website chat','Email','Phone line'],['English','Hindi'],
  [['I need help with a rental dispute','I can set that up. Are you the tenant or the owner?'],['Tenant','Thanks. Please upload your rent agreement here, and I’ll find a slot with Adv. Mehta.'],['Uploaded','Got it. Thursday at 3 pm is free. Shall I book it?']]),
 _ag('clerk','Clerk','Business','legal','Deadline tracker','#ff6a3d',103,'Keeps every hearing date and filing deadline in one place and reminds the team before anything is due.',['Track deadlines','Hearing reminders','Daily docket','Share updates'],['Slack','Email'],['English'],
  [['What’s due this week?','Two filings: a reply on Wednesday and a written statement on Friday.'],['Remind the team','Reminders set for Tuesday and Thursday mornings.'],['Any hearings?','One hearing on Monday at 11 am, court room 4.']]),
 _ag('voyage','Voyage','Business','travel','Trip enquiries','#ff6a3d',107,'Answers travel enquiries for an agency, shares packages that fit the budget and passes hot leads to your team.',['Suggest packages','Share prices','Check dates','Hand off leads'],['WhatsApp','Website chat','Email'],['English','Hindi','Arabic'],
  [['Kerala for 4 in March?','Our 5-day backwaters and hills package fits. Shall I share the plan?'],['Yes, budget friendly','The standard version uses 3-star stays and a shared houseboat. Want a quote?'],['Yes','I’ve passed your dates to Ravi, who’ll send it today.']]),
 _ag('gate','Gate','Business','travel','Hotel concierge','#2fd5a5',109,'Looks after guests from booking to checkout: early check-ins, taxis, restaurant tips and late requests.',['Guest requests','Book taxis','Local tips','Checkout help'],['WhatsApp','Mobile app'],['English','Hindi','Spanish','Arabic'],
  [['Can I check in early?','Your room can be ready at 11 am. Shall I confirm that?'],['Yes, and a taxi from the airport','Booked a taxi for 9:30 am. The driver will hold a sign with your name.'],['Dinner ideas?','The rooftop grill is a short walk away and open until 11 pm.']]),
 _ag('muse','Muse','Business','creators','Content planner','#d4ff3f',113,'Turns ideas into a posting calendar, drafts captions and reminds you when it’s time to film.',['Plan posts','Draft captions','Best time to post','Idea bank'],['Mobile app','Slack'],['English','Hindi','Spanish'],
  [['Plan next week','Five posts: two reels, two carousels and a story poll. Want the captions?'],['Yes','Captions drafted. The Tuesday reel works best at 7 pm.'],['Remind me to film','I’ll remind you on Monday at 10 am.']]),
 _ag('reel','Reel','Business','creators','Comments and DMs','#1b2cff',127,'Answers common questions in comments and DMs, routes brand deals to you and hides spam.',['Reply to comments','Sort DMs','Flag brand deals','Hide spam'],['Mobile app','Email'],['English','Hindi'],
  [['Any brand messages?','Two brand deals came in today. One fits your audience well.'],['Answer the FAQ comments','Replied to 23 comments asking where your jacket is from.'],['Hide spam','Hid 41 spam comments from today’s reel.']]),
 _ag('glow','Glow','Business','services','Salon bookings','#ff6a3d',131,'Books cuts, colour and spa slots with the right stylist and reminds clients the day before.',['Book stylists','Show prices','Reminders','Rebook regulars'],['WhatsApp','Website chat','Phone line'],['English','Hindi','Tamil'],
  [['Haircut on Saturday?','Neha has 11 am and 3 pm free on Saturday. Which suits you?'],['3 pm','Booked with Neha at 3 pm. Would you like a hair spa too?'],['No thanks','No problem. See you Saturday.']]),
 _ag('flex','Flex','Business','services','Gym membership','#2fd5a5',137,'Answers questions about plans and classes, books trials and nudges members who haven’t visited in a while.',['Plan questions','Book free trials','Class schedule','Win back members'],['WhatsApp','Mobile app'],['English','Hindi'],
  [['Do you have yoga?','Yoga runs at 7 am and 6 pm every weekday.'],['Can I try once?','Of course. A free trial class tomorrow at 7 am?'],['Yes','Booked. Bring a towel and a water bottle.']]),
 _ag('fixit','Fixit','Business','services','Repair jobs','#0b0c10',139,'Takes repair requests, gives a price range, books a technician and keeps the customer updated on arrival.',['Take requests','Price ranges','Book technicians','Arrival updates'],['WhatsApp','Phone line','Website chat'],['English','Hindi','Telugu'],
  [['My AC is leaking water','That’s usually a blocked drain pipe. A visit is ₹399 plus parts.'],['Book it','A technician can come today between 4 and 6 pm. Confirm?'],['Confirm','Booked. You’ll get a message when the technician is on the way.']])
);
const _map={nova:'retail',pixel:'retail',atlas:'tech',volt:'tech',mira:'health',juno:'food',orbit:'estate',lumi:'personal',echo:'personal',haven:'personal',kite:'travel',sage:'edu'};
LLD.AGENTS.forEach(a=>{a.ind=a.ind||_map[a.id];a.field=LLD.IND[a.ind].short});
/* The 3D core shows one agent per line of work */
LLD.ORBIT = LLD.INDUSTRIES.map(i=>LLD.AGENTS.find(a=>a.ind===i.id)).filter(Boolean);

LLD.PROTOS.push(
 {id:'menu', name:'Menu', ind:'food', kind:'Digital menu and ordering', color:'#d4ff3f', blurb:'Filter by diet, build an order and follow it to the pass.'},
 {id:'tables', name:'Tables', ind:'food', kind:'Floor-plan reservations', color:'#ff6a3d', blurb:'Pick a time and party size, then choose your table on the plan.'},
 {id:'queue', name:'Queue', ind:'health', kind:'Clinic check-in and queue', color:'#2fd5a5', blurb:'Check in, get a token and watch the queue move.'},
 {id:'nest', name:'Nest', ind:'estate', kind:'Property finder', color:'#7fb2ff', blurb:'Filter homes by budget and size, see them on a map, book a viewing.'},
 {id:'emi', name:'Loan', ind:'finance', kind:'Loan calculator', color:'#1b2cff', blurb:'Slide the amount, rate and years and watch the repayments redraw.'},
 {id:'invoice', name:'Invoice', ind:'finance', kind:'Invoice maker', color:'#0b0c10', blurb:'Add line items and tax, and watch a clean invoice build itself.'},
 {id:'clause', name:'Clause', ind:'legal', kind:'Contract builder', color:'#1b2cff', blurb:'Pick a template, switch clauses on and off and read the draft.'},
 {id:'seats', name:'Seats', ind:'travel', kind:'Seat picker', color:'#7fb2ff', blurb:'Choose seats on a live map and get your boarding pass.'},
 {id:'trip', name:'Trip', ind:'travel', kind:'Itinerary planner', color:'#ff6a3d', blurb:'Pick a place and a style, then shape each day and the budget.'},
 {id:'desk', name:'Desk', ind:'retail', kind:'Support inbox', color:'#ff6a3d', blurb:'Sort tickets, read the thread, reply with a template and resolve.'},
 {id:'habit', name:'Habit', ind:'personal', kind:'Habit tracker', color:'#2fd5a5', blurb:'Tick off the week, grow streaks and watch the heatmap fill.'},
 {id:'focus', name:'Focus', ind:'personal', kind:'Focus timer', color:'#d4ff3f', blurb:'Run focus sessions with breaks, a task list and a session count.'}
);
const _pmap={pulse:'tech',flow:'tech',slot:'services',route:'food',forma:'edu',aura:'retail',ledger:'personal',tutor:'edu',chord:'creators',lens:'creators'};
LLD.PROTOS.forEach(p=>{p.ind=p.ind||_pmap[p.id]});
