/* Triple i website prototype: content model.
   Items marked draft:true are copy written for the prototype that Triple i must confirm. */
window.TI = window.TI || {};

TI.fmt = {
  bdt(n, dec = 0) { return '৳ ' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }); },
  num(n) { return Number(n).toLocaleString('en-IN'); },
  bnDigits(s) { return String(s).replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[d]); }
};

TI.families = {
  commerce: { name: 'Commerce', c: 'var(--red)', blurb: 'Sell, stock and keep customers coming back' },
  ops: { name: 'Operations', c: 'var(--blue)', blurb: 'Money, people, production and projects' },
  inst: { name: 'Institutions', c: 'var(--green)', blurb: 'Complete systems for schools and hospitals' },
  ai: { name: 'Intelligence', c: 'var(--ink)', blurb: 'One assistant that reads across every module' }
};

TI.industries = [
  { id: 'retail', en: 'Super shops', bn: 'সুপার শপ', c: 'var(--red)' },
  { id: 'pharmacy', en: 'Pharmacies', bn: 'ফার্মেসি', c: 'var(--blue)' },
  { id: 'restaurant', en: 'Restaurants', bn: 'রেস্টুরেন্ট', c: 'var(--green)' },
  { id: 'tiles', en: 'Tile & sanitary showrooms', bn: 'টাইলস শোরুম', c: 'var(--amber)' },
  { id: 'manufacturing', en: 'Factories', bn: 'কারখানা', c: 'var(--cyan)' },
  { id: 'distribution', en: 'Distributors', bn: 'ডিস্ট্রিবিউটর', c: 'var(--lime)' },
  { id: 'education', en: 'Schools & colleges', bn: 'স্কুল ও কলেজ', c: 'var(--red)' },
  { id: 'healthcare', en: 'Hospitals & clinics', bn: 'হাসপাতাল ও ক্লিনিক', c: 'var(--blue)' },
  { id: 'services', en: 'Agencies & offices', bn: 'এজেন্সি ও অফিস', c: 'var(--green)' }
];

TI.products = [
  {
    id: 'pos', code: 'POS', fam: 'commerce', name: 'Triple i POS', short: 'Point of sale',
    bn: 'এক কাউন্টারে বিক্রি, স্টক আর হিসাব',
    tagline: 'Checkout software for every kind of counter.',
    desc: 'Four editions of one POS, each shaped around how that shop actually sells: by the kilo, by the strip, by the table or by the square foot.',
    ind: ['retail', 'pharmacy', 'restaurant', 'tiles'],
    bullets: ['Four editions: Grocery, Pharmacy, Restaurant, Tiles', 'Keeps billing when the internet drops', 'bKash, Nagad, card and cash on one screen'],
    connects: ['inv', 'acc', 'crm', 'llm'],
    editions: [
      { id: 'grocery', name: 'Grocery & Super Shop', short: 'Grocery', c: 'var(--red)',
        pitch: 'Fast lanes for packaged goods, loose rice and dal by the kilo, and loyal regulars.',
        feats: ['Barcode and PLU scanning', 'Weighing-scale items priced by kg', 'Membership points with SMS receipts', 'Multi-counter shifts with cash count', 'Low-stock alerts and supplier purchase'] },
      { id: 'pharmacy', name: 'Pharmacy', short: 'Pharmacy', c: 'var(--blue)',
        pitch: 'Batch and expiry on every line, so the oldest stock leaves first and nothing expires on the shelf.',
        feats: ['Search by brand or generic name', 'Batch and expiry on every sale (FEFO)', 'Sell by piece, strip or box', 'Prescription photo and doctor reference', 'Near-expiry and return-to-supplier lists'] },
      { id: 'restaurant', name: 'Restaurant', short: 'Restaurant', c: 'var(--green)',
        pitch: 'Tables, kitchen tickets and split bills, with every dish deducting its own ingredients.',
        feats: ['Live table map with order status', 'KOT to kitchen and bar printers', 'Split bills, merge tables, service charge', 'Dine-in, takeaway and delivery in one queue', 'Recipe costing per dish'] },
      { id: 'tiles', name: 'Tiles & Sanitary', short: 'Tiles', c: 'var(--amber)',
        pitch: 'Quote in square feet, sell in boxes, deliver by shade. The maths is done for your salespeople.',
        feats: ['Square feet, box and piece converted automatically', 'Shade and caliber tracked per lot', 'Room calculator with wastage', 'Delivery challans for site drops', 'Contractor and project ledgers with dues'] }
    ],
    groups: [
      { t: 'At the counter', c: 'var(--red)', items: [['Offline billing', 'Bills keep printing without internet and sync when it returns.'], ['Every way to pay', 'bKash, Nagad, Rocket, cards and cash, including split payments.'], ['VAT invoices', 'Mushak-6.3 format invoices and a sales register for your VAT return.']] },
      { t: 'Behind the counter', c: 'var(--blue)', items: [['Shift close', 'Cash count by note, expected vs actual, signed off per cashier.'], ['Purchases and returns', 'Supplier orders, goods received and returns in the same screen.'], ['Price and offer rules', 'Time-bound discounts, buy-x-get-y and member prices.']] },
      { t: 'For the owner', c: 'var(--green)', items: [['All outlets, one view', 'Sales, stock and cash by outlet, live from your phone.'], ['Staff permissions', 'Who can discount, void or reprint, and an audit log of each.'], ['Ask in Bangla', 'Triple i LLM answers sales questions in plain Bangla or English.']] }
    ]
  },
  {
    id: 'inv', code: 'INV', fam: 'commerce', name: 'Triple i Inventory', short: 'Inventory & warehouse',
    bn: 'গুদাম থেকে শোরুম, প্রতিটি পণ্যের হিসাব',
    tagline: 'Know what you have, where it is, and when to reorder.',
    desc: 'Multi-godown stock with bin locations, batches, serials and transfers, valued the way your accountant expects.',
    ind: ['retail', 'pharmacy', 'tiles', 'manufacturing', 'distribution'],
    bullets: ['Multiple godowns and bin locations', 'Batch, serial and expiry tracking', 'Reorder points that draft purchase orders'],
    connects: ['pos', 'erp', 'acc', 'llm'],
    groups: [
      { t: 'Stock', c: 'var(--red)', items: [['Godowns and bins', 'Track stock down to the rack and shelf.'], ['Batches and serials', 'Expiry dates, lot numbers and warranty serials.'], ['Barcode and QR labels', 'Print labels from any item or receipt.']] },
      { t: 'Movement', c: 'var(--blue)', items: [['Transfers with challan', 'Move stock between godowns and outlets with a printed challan.'], ['Mobile stock count', 'Count with a phone camera; differences post as adjustments.'], ['Damage and returns', 'Record breakage and supplier returns with reasons.']] },
      { t: 'Planning', c: 'var(--green)', items: [['Reorder points', 'Low stock drafts a purchase order for review.'], ['Valuation', 'FIFO or weighted average, posted to Accounts.'], ['Slow movers', 'See what has not sold in 30, 60 or 90 days.']] }
    ]
  },
  {
    id: 'crm', code: 'CRM', fam: 'commerce', name: 'Triple i CRM', short: 'Customers & sales pipeline',
    bn: 'প্রতিটি লিড, ফলো-আপ আর বকেয়া এক জায়গায়',
    tagline: 'Every lead, follow-up and due, in one place.',
    desc: 'Capture leads from your Facebook page, website and walk-ins, move them through a pipeline, and remind your team who to call today.',
    ind: ['retail', 'tiles', 'distribution', 'services', 'education'],
    bullets: ['Leads from Facebook, website and walk-ins', 'Pipeline with follow-up reminders', 'Bulk SMS and WhatsApp campaigns'],
    connects: ['pos', 'acc', 'prj', 'llm'],
    groups: [
      { t: 'Leads', c: 'var(--red)', items: [['Every source', 'Facebook page, website forms, calls and walk-ins.'], ['Duplicate check', 'Matches by phone number before creating a new lead.'], ['Assignment rules', 'Route leads by area, product or salesperson.']] },
      { t: 'Pipeline', c: 'var(--blue)', items: [['Stages you define', 'Drag deals from enquiry to quotation to won.'], ['Quotation to invoice', 'Turn an accepted quote into an invoice in one step.'], ['Field visits', 'Check-ins with location for field sales teams.']] },
      { t: 'Retention', c: 'var(--green)', items: [['Campaigns', 'Masking SMS and WhatsApp to segments you choose.'], ['Dues and collection', 'Who owes what, with reminders before the due date.'], ['Customer history', 'Every purchase, call and complaint on one timeline.']] }
    ]
  },
  {
    id: 'acc', code: 'ACC', fam: 'ops', name: 'Triple i Accounts', short: 'Accounting & VAT',
    bn: 'লাল খাতার দিন শেষ',
    tagline: 'Retire the lal khata. Keep the discipline.',
    desc: 'Double-entry accounting with the vouchers, cheques and VAT formats Bangladeshi accountants already use, fed automatically by every other Triple i product.',
    ind: ['retail', 'pharmacy', 'restaurant', 'tiles', 'manufacturing', 'distribution', 'education', 'healthcare', 'services'],
    bullets: ['Payment, receipt, journal and contra vouchers', 'Post-dated cheque register', 'Trial balance, P&L and balance sheet live'],
    connects: ['pos', 'hrm', 'erp', 'llm'],
    groups: [
      { t: 'Daily books', c: 'var(--red)', items: [['Vouchers', 'Payment, receipt, journal and contra, with approval steps.'], ['Party ledgers', 'Customer and supplier dues, ageing and statements.'], ['Cheque register', 'Post-dated cheques with clearing reminders.']] },
      { t: 'Compliance', c: 'var(--blue)', items: [['VAT', 'Mushak formats and a purchase and sales register.'], ['Tax deducted at source', 'Track TDS and VDS on bills and payments.'], ['Audit trail', 'Every edit kept, with who and when.']] },
      { t: 'Reporting', c: 'var(--green)', items: [['Statements', 'Trial balance, P&L, balance sheet and cash flow.'], ['Branches and cost centres', 'Profit by outlet, project or department.'], ['Bank reconciliation', 'Import statements and match in bulk.']] }
    ]
  },
  {
    id: 'hrm', code: 'HRM', fam: 'ops', name: 'Triple i HRM', short: 'HR, attendance & payroll',
    bn: 'হাজিরা থেকে বেতন, এক ক্লিকে',
    tagline: 'From fingerprint to payslip without a spreadsheet.',
    desc: 'Attendance from your devices, shifts and leave, and payroll with the salary structure, festival bonuses and deductions Bangladeshi companies run every month.',
    ind: ['retail', 'pharmacy', 'restaurant', 'tiles', 'manufacturing', 'distribution', 'education', 'healthcare', 'services'],
    bullets: ['Fingerprint and face-device attendance', 'Payroll with festival bonus and overtime', 'Employee app for leave and payslips'],
    connects: ['acc', 'erp', 'prj', 'llm'],
    groups: [
      { t: 'Time', c: 'var(--red)', items: [['Device attendance', 'Pulls punches from fingerprint and face devices.'], ['Shifts and rosters', 'Rotating shifts, night shifts and weekly holidays.'], ['Leave', 'Casual, sick, earned and maternity leave with balances.']] },
      { t: 'Pay', c: 'var(--blue)', items: [['Salary structure', 'Basic, house rent, medical and conveyance per grade.'], ['Bonus and overtime', 'Festival bonuses and overtime calculated per policy.'], ['Deductions', 'Provident fund, loans, advance and income tax.']] },
      { t: 'People', c: 'var(--green)', items: [['Employee app', 'Apply for leave, see attendance, download payslips.'], ['Disbursement', 'Bank advice files or mobile wallet salary.'], ['Records', 'Documents, promotions and appraisals per employee.']] }
    ]
  },
  {
    id: 'erp', code: 'ERP', fam: 'ops', name: 'Triple i ERP', short: 'Manufacturing & distribution',
    bn: 'ক্রয় থেকে উৎপাদন থেকে ডেলিভারি',
    tagline: 'Purchase, production and distribution on one ledger.',
    desc: 'For manufacturers and distributors: imports and LCs, production orders, quality checks, depots, dealers and the sales reps who visit them.',
    ind: ['manufacturing', 'distribution'],
    bullets: ['Procurement with LC tracking', 'Production orders and bill of materials', 'Depots, dealers and sales-rep app'],
    connects: ['inv', 'acc', 'hrm', 'llm'],
    groups: [
      { t: 'Source', c: 'var(--red)', items: [['Procurement', 'Requisition, comparison, purchase order and receipt.'], ['LC management', 'Letters of credit, shipments and landed cost.'], ['Supplier scorecards', 'Lead time, price and quality per supplier.']] },
      { t: 'Make', c: 'var(--blue)', items: [['Bill of materials', 'Multi-level BOMs with costing.'], ['Production orders', 'Plan, issue material, record output and wastage.'], ['Quality checks', 'Inspection points with pass, hold or reject.']] },
      { t: 'Deliver', c: 'var(--green)', items: [['Depots and dealers', 'Stock, credit limits and targets per dealer.'], ['Sales-rep app', 'Orders and collections from the field, even offline.'], ['Management dashboard', 'Daily numbers for directors, by plant and region.']] }
    ]
  },
  {
    id: 'prj', code: 'PRJ', fam: 'ops', name: 'Triple i Projects', short: 'Project management',
    bn: 'প্রতিটি প্রজেক্ট সময়মতো, বাজেটের মধ্যে',
    tagline: 'The project discipline we run on, packaged for your team.',
    desc: 'Plans, boards, timesheets and budgets, plus the risk and issue registers PMP-certified managers expect, built by a company that delivers projects for a living.',
    ind: ['services', 'manufacturing', 'distribution'],
    bullets: ['Gantt, boards and milestones', 'Timesheets and budget vs actual', 'Risk, issue and decision registers'],
    connects: ['hrm', 'acc', 'crm', 'llm'],
    groups: [
      { t: 'Plan', c: 'var(--red)', items: [['Gantt and milestones', 'Dependencies, baselines and critical path.'], ['Boards', 'Kanban or sprint boards for day-to-day work.'], ['Templates', 'Start new projects from your best past one.']] },
      { t: 'Control', c: 'var(--blue)', items: [['Timesheets', 'Hours per task, approved weekly.'], ['Budget vs actual', 'Cost from timesheets and expenses, per milestone.'], ['RAID registers', 'Risks, assumptions, issues and decisions.']] },
      { t: 'Report', c: 'var(--green)', items: [['Weekly status', 'Red, amber or green per stream, generated from the plan.'], ['Client portal', 'Clients see progress and approve deliverables.'], ['Portfolio view', 'Every project, its health and its margin.']] }
    ]
  },
  {
    id: 'edu', code: 'EDU', fam: 'inst', name: 'Triple i School', short: 'School & college management',
    bn: 'ভর্তি থেকে রেজাল্ট, অভিভাবকের মোবাইলে',
    tagline: 'From admission to results, with guardians in the loop.',
    desc: 'Admissions, attendance, fees, exams and results for schools, colleges and coaching centres, with an SMS to the guardian whenever it matters.',
    ind: ['education'],
    bullets: ['Attendance with SMS to guardians', 'Fees through bKash and Nagad', 'Exams, GPA and printed result cards'],
    connects: ['acc', 'hrm', 'crm', 'llm'],
    groups: [
      { t: 'Students', c: 'var(--red)', items: [['Admission', 'Online forms, merit lists and student IDs.'], ['Attendance', 'Daily attendance with SMS to guardians for absences.'], ['Guardian app', 'Results, fees, notices and homework.']] },
      { t: 'Academics', c: 'var(--blue)', items: [['Class routine', 'Teachers, rooms and periods without clashes.'], ['Exams and results', 'Marks entry, GPA calculation and result cards.'], ['Certificates', 'Testimonials, transfer certificates and ID cards.']] },
      { t: 'Administration', c: 'var(--green)', items: [['Fees', 'Monthly and admission fees, waivers and dues.'], ['Online payment', 'Guardians pay with bKash, Nagad or card.'], ['Staff payroll', 'Teacher salary and attendance through HRM.']] }
    ]
  },
  {
    id: 'hms', code: 'HMS', fam: 'inst', name: 'Triple i Hospital', short: 'Hospital & clinic management',
    bn: 'সিরিয়াল থেকে রিপোর্ট, রোগীর সময় বাঁচান',
    tagline: 'Shorter queues at the front desk, cleaner books behind it.',
    desc: 'Doctor serials, OPD and IPD, lab reports, billing and an in-house pharmacy, for clinics, diagnostic centres and hospitals.',
    ind: ['healthcare'],
    bullets: ['Doctor serial and appointment booking', 'OPD, IPD, beds and discharge', 'Lab reports and in-house pharmacy'],
    connects: ['pos', 'acc', 'hrm', 'llm'],
    groups: [
      { t: 'Front desk', c: 'var(--red)', items: [['Doctor serials', 'Book by phone, app or counter; SMS when the turn is near.'], ['Registration', 'One patient ID across every visit and department.'], ['Billing', 'Packages, discounts and insurance in one bill.']] },
      { t: 'Clinical', c: 'var(--blue)', items: [['OPD and IPD', 'Prescriptions, admissions, rounds and discharge.'], ['Beds', 'Ward and cabin occupancy at a glance.'], ['Lab and imaging', 'Sample tracking and report delivery by SMS.']] },
      { t: 'Back office', c: 'var(--green)', items: [['Pharmacy', 'In-house pharmacy runs on Triple i POS.'], ['Doctor accounts', 'Consultation fees and referral accounts per doctor.'], ['Reports', 'Daily collection, department revenue and occupancy.']] }
    ]
  },
  {
    id: 'llm', code: 'LLM', fam: 'ai', name: 'Triple i LLM', short: 'Private AI assistant',
    bn: 'বাংলায় প্রশ্ন করুন, উত্তর পান নিজের ডেটা থেকে',
    tagline: 'Ask your business a question in Bangla.',
    desc: 'A private language model that answers from your own Triple i data and documents, in Bangla or English, on a server you control.',
    ind: ['retail', 'pharmacy', 'restaurant', 'tiles', 'manufacturing', 'distribution', 'education', 'healthcare', 'services'],
    bullets: ['Questions in Bangla or English', 'Answers from your own data, with sources', 'Runs on your server or private cloud'],
    connects: ['pos', 'acc', 'hrm', 'erp'],
    draft: true,
    groups: [
      { t: 'Ask', c: 'var(--red)', items: [['Plain-language questions', 'Type or speak in Bangla or English.'], ['Every module', 'Sales, stock, dues, attendance and production.'], ['Charts in the answer', 'Numbers come back with a chart and the source.']] },
      { t: 'Documents', c: 'var(--blue)', items: [['Policies and SOPs', 'Ask your HR policy or SOP library a question.'], ['Summaries', 'Daily and weekly summaries sent to owners.'], ['Drafting', 'Letters, notices and replies drafted for review.']] },
      { t: 'Control', c: 'var(--green)', items: [['Private deployment', 'On your server or a private cloud of your choice.'], ['Role-based access', 'A cashier cannot ask about payroll.'], ['Audit log', 'Every question and answer recorded.']] }
    ]
  }
];
TI.productById = Object.fromEntries(TI.products.map(p => [p.id, p]));

TI.bundles = [
  { name: 'Super shop', items: ['pos', 'inv', 'crm', 'acc'], p: 'Grocery POS on every counter, stock across godowns, members and dues, books that close themselves.', who: 'Single outlets to 20-branch chains' },
  { name: 'Pharmacy chain', items: ['pos', 'inv', 'acc'], p: 'Pharmacy POS with batch and expiry, central purchasing and transfers between branches.', who: 'Retail pharmacies and hospital pharmacies' },
  { name: 'Factory', items: ['erp', 'inv', 'hrm', 'acc'], p: 'Procurement to production to depot, with attendance and payroll for the whole workforce.', who: 'Manufacturers and importers' },
  { name: 'Clinic & diagnostic', items: ['hms', 'pos', 'acc', 'hrm'], p: 'Serials, reports and billing at the front, pharmacy and payroll behind it.', who: 'Clinics, diagnostic centres, hospitals' }
];

TI.integrations = [
  ['bKash', 'Mobile wallet payments and salary', 'Payments'],
  ['Nagad', 'Mobile wallet payments', 'Payments'],
  ['Rocket', 'Mobile wallet payments', 'Payments'],
  ['SSLCommerz', 'Cards and online checkout', 'Payments'],
  ['Card terminals', 'Visa, Mastercard, Amex', 'Payments'],
  ['ZKTeco', 'Fingerprint and face attendance', 'Devices'],
  ['Thermal printers', '58 mm and 80 mm receipts, KOT', 'Devices'],
  ['Barcode & labels', 'Scanners and label printers', 'Devices'],
  ['Weighing scales', 'Label-printing scales, PLU', 'Devices'],
  ['SMS gateway', 'Masking and non-masking SMS', 'Messaging'],
  ['WhatsApp Business', 'Receipts, reminders, campaigns', 'Messaging'],
  ['Couriers', 'Pathao, RedX, Steadfast', 'Delivery']
];

TI.whyProducts = [
  { t: 'Bangla or English, per user', p: 'Cashiers work in Bangla, accountants in English. Same screens, same data.', c: 'var(--red)', ico: 'lang' },
  { t: 'Bills print without internet', p: 'POS keeps selling when the connection drops and syncs the moment it returns.', c: 'var(--blue)', ico: 'wifi' },
  { t: 'Local payments built in', p: 'bKash, Nagad, Rocket and cards reconcile straight into your books.', c: 'var(--green)', ico: 'pay' },
  { t: 'VAT-ready invoices', p: 'Mushak-6.3 invoices and the purchase and sales registers your VAT consultant asks for.', c: 'var(--amber)', ico: 'doc' },
  { t: 'One shared ledger', p: 'Every product posts to Accounts. No re-typing between systems at month end.', c: 'var(--cyan)', ico: 'link' },
  { t: 'Setup and training in Bangla', p: 'A Dhaka team imports your data, connects your devices and trains your staff.', c: 'var(--lime)', ico: 'people' }
];

TI.rollout = [
  { d: 'Day 1', t: 'Demo and scoping', p: 'We map your outlets, users and devices, and agree what goes live first.' },
  { d: 'Day 2–3', t: 'Setup and data import', p: 'Items, opening stock, customers and ledgers imported from your Excel files.' },
  { d: 'Day 4', t: 'Devices and payments', p: 'Printers, scanners, scales and bKash or Nagad accounts connected and tested.' },
  { d: 'Day 5', t: 'Training', p: 'Hands-on sessions in Bangla for cashiers, managers and accounts.' },
  { d: 'Day 6+', t: 'Go live with support', p: 'We stay on call through your first month-end close.' }
];

TI.productFaqs = [
  ['Can we start with one product and add more later?', 'Yes. Every product runs on its own and connects to the others when you add them. Most shops start with POS and add Accounts or HRM later.'],
  ['Cloud or on our own server?', 'Both. Cloud is a monthly subscription per outlet. On-premise is a one-time licence with yearly support, for businesses that want data on their own hardware.'],
  ['What happens when the internet goes down?', 'POS keeps billing and printing receipts on the counter. Sales sync to the cloud and the other modules as soon as the connection returns.'],
  ['Can you move our data from our old software or Excel?', 'Yes. We import items, opening stock, customers, suppliers and ledger balances as part of setup.'],
  ['Do you support outside Dhaka?', 'Yes. Setup and training can be on-site or remote, and support is by phone, WhatsApp and remote session.']
];

TI.services = [
  { id: 'web', t: 'Web application development', tag: 'Web', p: 'Full-stack web applications built with React, Next.js, Node.js and modern cloud architecture. Responsive, fast and secure.', stack: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL'], ico: 'web' },
  { id: 'mobile', t: 'Mobile app development', tag: 'Mobile', p: 'Native and cross-platform apps for iOS and Android with React Native, Flutter, Swift and Kotlin.', stack: ['React Native', 'Flutter', 'Swift', 'Kotlin'], ico: 'mobile' },
  { id: 'ai', t: 'AI & machine learning', tag: 'AI', p: 'Custom models, chatbots, recommendation engines and automation built into the workflows you already have.', stack: ['Python', 'PyTorch', 'TensorFlow', 'LangChain', 'OpenAI'], ico: 'ai' },
  { id: 'pm', t: 'Project management & consulting', tag: 'PMP', p: 'PMP-certified managers who own scope, schedule and risk, with agile delivery and status you can audit.', stack: ['PMP', 'Scrum', 'Jira', 'RAID logs'], ico: 'pm' },
  { id: 'design', t: 'UI/UX design', tag: 'Design', p: 'Research, interfaces and design systems that convert, from wireframe to tested prototype.', stack: ['Figma', 'Design systems', 'Usability tests'], ico: 'design' },
  { id: 'cloud', t: 'Cloud & DevOps', tag: 'Cloud', p: 'Infrastructure, CI/CD pipelines, containers and auto-scaling on AWS, Azure and Google Cloud.', stack: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes'], ico: 'cloud' },
  { id: 'api', t: 'API development & integration', tag: 'API', p: 'REST and GraphQL APIs, payment gateways, third-party integrations and microservices.', stack: ['REST', 'GraphQL', 'Stripe', 'SSLCommerz'], ico: 'api' },
  { id: 'qa', t: 'Quality assurance & testing', tag: 'QA', p: 'Manual and automated testing: unit, integration, end-to-end and performance.', stack: ['Playwright', 'Jest', 'k6', 'Appium'], ico: 'qa' }
];

TI.process = [
  { t: 'Discovery & planning', p: 'Requirements, scope, timeline and a project roadmap you sign off.', dur: '1–2 weeks' },
  { t: 'Design & prototype', p: 'Wireframes and clickable prototypes validated with your team before code.', dur: '2–3 weeks' },
  { t: 'Agile development', p: 'Two-week sprints, a demo every week and progress you can see.', dur: 'Sprints of 2 weeks' },
  { t: 'Launch & support', p: 'QA, deployment, handover and SLA-backed maintenance.', dur: 'Ongoing' }
];

TI.models = [
  { t: 'Fixed scope', p: 'A defined product with a fixed price and date. Best when requirements are clear.', dl: [['Best for', 'MVPs, defined rebuilds'], ['Typical length', '6–10 weeks'], ['Billing', 'By milestone']] },
  { t: 'Time & materials', p: 'Pay for the hours used, adjust scope every sprint. Best when the product is still being discovered.', dl: [['Best for', 'Evolving products'], ['Typical length', '3–5 months'], ['Billing', 'Monthly']] },
  { t: 'Dedicated team', p: 'Engineers, a designer and a PMP-certified manager working only on your roadmap.', dl: [['Best for', 'Enterprise platforms'], ['Typical length', '6–12 months+'], ['Billing', 'Monthly per seat']] }
];

TI.stack = [
  ['Frontend', ['React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'TypeScript']],
  ['Backend', ['Node.js', 'Python', 'Go', '.NET', 'GraphQL']],
  ['Mobile', ['React Native', 'Flutter', 'Swift', 'Kotlin']],
  ['AI / ML', ['TensorFlow', 'PyTorch', 'OpenAI', 'LangChain']],
  ['Cloud & DevOps', ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes']],
  ['Data', ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase']]
];

TI.stats = [
  { n: 50, s: '+', l: 'projects delivered for clients in five industries' },
  { n: 95, s: '%', l: 'client satisfaction across engagements' },
  { n: 30, s: '+', l: 'engineers, designers and project managers' },
  { n: 5, s: '+', l: 'years building software' }
];

TI.cases = [
  { id: 'finpro', t: 'FinPro ERP System', ind: 'Manufacturing', cat: ['enterprise', 'web'], m: ['4', 'departments on one platform'], p: 'An ERP for a mid-size manufacturer that consolidated HR, inventory, finance and operations into a single platform.', stack: ['Angular', '.NET Core', 'SQL Server', 'Azure', 'Power BI'], art: 'bars',
    ch: 'Four departments ran on separate spreadsheets and a legacy accounting tool, so month-end close took days of reconciliation.', so: 'A modular ERP on .NET Core and Angular with a shared data model, role-based approvals and Power BI dashboards for management.' },
  { id: 'educonnect', t: 'EduConnect Learning App', ind: 'Education', cat: ['mobile', 'ai'], m: ['10K+', 'students learning on it'], p: 'A cross-platform learning app with live video classes, progress tracking and AI-driven study plans.', stack: ['Flutter', 'Firebase', 'Node.js', 'OpenAI API'], art: 'orbits',
    ch: 'Students needed live classes and personal study plans on low-cost Android phones with patchy connections.', so: 'A Flutter app with adaptive video, offline lesson caching and an AI planner that adjusts to each student\'s progress.' },
  { id: 'shopease', t: 'ShopEase Marketplace', ind: 'E-commerce', cat: ['ecommerce', 'web'], m: ['50K+', 'monthly active users'], p: 'A multi-vendor marketplace with inventory management, payment integration and an admin dashboard.', stack: ['Next.js', 'Stripe', 'MongoDB', 'Elasticsearch'], art: 'grid',
    ch: 'Vendors needed their own stores and stock, while buyers expected one fast search and one checkout.', so: 'A Next.js storefront with Elasticsearch search, vendor dashboards and split payments through Stripe.' },
  { id: 'logitrack', t: 'LogiTrack Fleet Management', ind: 'Logistics', cat: ['enterprise', 'web'], m: ['2,000+', 'vehicles tracked live'], p: 'Real-time fleet tracking and route optimisation with live dashboards and predictive maintenance alerts.', stack: ['Next.js', 'Go', 'TimescaleDB', 'WebSocket', 'GCP'], art: 'routes',
    ch: 'GPS pings from thousands of vehicles had to reach dispatchers within seconds and feed maintenance planning.', so: 'A Go ingestion service writing to TimescaleDB, streamed over WebSockets to a Next.js control room.' },
  { id: 'retailx', t: 'RetailX Recommendations', ind: 'Retail', cat: ['ai'], m: ['+35%', 'average order value'], p: 'A recommendation engine that personalises suggestions from browsing and purchase history.', stack: ['Python', 'TensorFlow', 'FastAPI', 'Redis'], art: 'nodes',
    ch: 'Generic "popular items" blocks were not moving basket size.', so: 'A TensorFlow model served through FastAPI with Redis feature caching, A/B tested against the old blocks.' },
  { id: 'healthbridge', t: 'HealthBridge Patient Portal', ind: 'Healthcare', cat: ['web', 'mobile'], m: ['HIPAA', 'compliant web and mobile'], p: 'A patient portal for appointments, medical records and secure messaging with providers.', stack: ['React', 'Node.js', 'PostgreSQL', 'React Native', 'AWS'], art: 'pulse',
    ch: 'Patients booked by phone and records lived in three systems, with strict privacy requirements.', so: 'A HIPAA-aligned React and React Native portal on AWS with audit logging and encrypted messaging.' }
];

TI.quotes = [
  { q: 'Triple i transformed our outdated systems into a modern, scalable platform. Their project management was exceptional. Every milestone hit on time.', n: 'Sarah Mitchell', r: 'CTO, Logitech Solutions', c: 'var(--blue)' },
  { q: 'Their AI-powered recommendation engine increased our customer engagement by 40%. The team understands both technology and business impact.', n: 'David Chen', r: 'VP of Product, RetailX', c: 'var(--red)' },
  { q: 'From day one, their PMP-certified team kept us informed and in control. The mobile app they built has been our highest-rated launch.', n: 'Amina Rahman', r: 'Director of Digital, HealthBridge', c: 'var(--green)' }
];

TI.jobs = [
  { id: 'project-manager', t: 'Project Manager', dept: 'Delivery', type: 'Full-time', place: 'Hybrid · Dhaka', sal: '৳ 1,00,000 – 1,60,000', exp: '4+ years', dl: '15 Oct 2026',
    skills: ['PMP', 'Agile/Scrum', 'Jira', 'Stakeholder management', 'Risk management'],
    about: 'Own delivery for two to three client projects at a time: scope, schedule, budget and the weekly status our clients rely on.',
    resp: ['Run discovery and turn it into a signed-off plan and roadmap.', 'Lead sprint ceremonies and weekly client demos.', 'Keep the RAID log, budget and schedule current and honest.', 'Coordinate engineers, designers and QA across time zones.'],
    req: ['4+ years managing software projects.', 'PMP or equivalent certification preferred.', 'Clear written English for international clients.', 'Comfort with Jira, Confluence and burn-down reporting.'] },
  { id: 'ai-ml-engineer', t: 'AI / ML Engineer', dept: 'Engineering', type: 'Full-time', place: 'Remote · Bangladesh', sal: '৳ 90,000 – 1,50,000', exp: '3+ years', dl: '30 Sep 2026',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'OpenAI API', 'LangChain'],
    about: 'Build production machine-learning models and bring AI into client applications and Triple i LLM, from chatbots to predictive analytics.',
    resp: ['Design, train and deploy models for client use cases.', 'Build and maintain ML pipelines and preprocessing.', 'Integrate OpenAI, LangChain and custom models into web and mobile products.', 'Monitor model performance and iterate.'],
    req: ['3+ years in ML/AI with Python.', 'TensorFlow, PyTorch or similar.', 'NLP, computer vision or recommendation systems.', 'Cloud ML services such as SageMaker or Vertex AI.'] },
  { id: 'mobile-app-developer', t: 'Mobile App Developer', dept: 'Engineering', type: 'Full-time', place: 'Remote · Bangladesh', sal: '৳ 60,000 – 1,00,000', exp: '2+ years', dl: '15 Sep 2026',
    skills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Testing', 'Git'],
    about: 'Ship iOS and Android apps for clients and for Triple i products, including the employee, guardian and sales-rep apps.',
    resp: ['Build features across React Native or Flutter codebases.', 'Write tests and keep release pipelines green.', 'Work with designers on interaction details.', 'Profile and fix performance on low-end Android devices.'],
    req: ['2+ years shipping mobile apps to the stores.', 'React Native or Flutter, plus some native Swift or Kotlin.', 'Offline-first data and sync experience is a plus.', 'Comfortable with Git and code review.'] },
  { id: 'full-stack-developer', t: 'Full-Stack Developer', dept: 'Engineering', type: 'Full-time', place: 'Hybrid · Dhaka', sal: '৳ 70,000 – 1,20,000', exp: '3+ years', dl: '31 Aug 2026',
    skills: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'GraphQL'],
    about: 'Build web platforms for international clients and the Triple i product suite, from database schema to the last pixel.',
    resp: ['Design APIs and data models with the team.', 'Build React and Next.js interfaces from Figma designs.', 'Own features end to end, including tests and monitoring.', 'Review code and mentor junior developers.'],
    req: ['3+ years of full-stack TypeScript.', 'React, Next.js, Node.js and PostgreSQL.', 'REST and GraphQL API design.', 'CI/CD and cloud deployment experience.'] }
];

TI.perks = [
  { t: 'Remote-first, flexible hours', p: 'Work from Dhaka, from home or from anywhere in Bangladesh, with overlap hours for clients.', c: 'var(--red)', ico: 'home' },
  { t: 'Health coverage', p: 'Health, dental and vision coverage for you.', c: 'var(--blue)', ico: 'health' },
  { t: 'Learning budget', p: 'Conferences, courses and certifications, including PMP.', c: 'var(--green)', ico: 'book' },
  { t: 'Real products', p: 'Work on software that thousands of shops, students and patients use every day.', c: 'var(--amber)', ico: 'spark' }
];

TI.offices = [
  { city: 'Dhaka', role: 'Headquarters, engineering and product support', tz: 'Asia/Dhaka', addr: 'Flat E-1 (Level 5), House 07, Road 07, SW(E), Gulshan-1, Dhaka 1212, Bangladesh', phone: '+880 1308-229690', email: 'info@tripleibd.com' },
  { city: 'Austin', role: 'Client partnerships, North America', tz: 'America/Chicago', addr: '5511 Parkcrest Dr, Suite 103, Austin, TX 78731, United States', phone: '+1 (469) 712-4672', email: 'contact@tripleibd.com' }
];

/* hero counter: four editions of Triple i POS */
TI.counter = {
  grocery: { store: 'Nobanno Super Shop', area: 'Dhanmondi · Counter 3', pay: 'Nagad', payC: '#F26522', items: [
    ['Miniket rice 5 kg', '', '1', 385], ['Masoor dal (loose)', 'Scale · 1.250 kg @ 140/kg', '1.25 kg', 175], ['Soybean oil 2 L', '', '1', 380], ['Farm eggs, 1 dozen', '', '1', 150], ['Fresh milk 1 L', 'Member price', '2', 190]
  ], vat: 64, disc: 0 },
  pharmacy: { store: 'Shefa Pharmacy', area: 'Mirpur 10 · Counter 1', pay: 'bKash', payC: '#E2136E', items: [
    ['Paracetamol 500 mg', 'Batch PX2391 · exp 08/27', '2 strips', 24], ['Omeprazole 20 mg', 'Batch OM1182 · exp 01/27', '2 strips', 140], ['Cetirizine 10 mg', 'Batch CT0921 · exp 11/26', '1 strip', 30], ['Oral saline (ORS)', 'Batch OR5510 · exp 06/28', '5 pcs', 30], ['Calcium + D3', 'Batch CD7720 · exp 03/27', '1 strip', 120]
  ], vat: 0, disc: 17 },
  restaurant: { store: 'Kacchi Ghor', area: 'Banani · Table 7 · KOT #218', pay: 'Card', payC: '#2790B1', items: [
    ['Kacchi biryani (full)', 'Kitchen 1', '2', 840], ['Chicken roast', 'Kitchen 1', '2', 360], ['Borhani', 'Bar', '3', 240], ['Firni', 'Dessert', '2', 180]
  ], vat: 81, disc: 0, svc: 81 },
  tiles: { store: 'Mosaic Tiles & Sanitary', area: 'Tejgaon · Showroom', pay: 'Cash + due', payC: '#D48538', items: [
    ['Porcelain 60×60 glossy', 'Shade S-14 · Cal 3 · 144 sft → 10 box', '10 box', 14725], ['Wall tile 25×40 matt', 'Shade W-02 · 86 sft → 8 box', '8 box', 6026], ['Tile adhesive 20 kg', 'Godown 2', '6 bag', 3900], ['Grout, white 1 kg', '', '4', 480]
  ], vat: 0, disc: 754 }
};

TI.askQs = [
  { q: 'আজ কত টাকার বিক্রি হলো?', en: 'How much did we sell today?', bn: true,
    a: 'আজ সকাল ৯টা থেকে এখন পর্যন্ত ৳৪৮,২১০ টাকার বিক্রি হয়েছে, যা গত মঙ্গলবারের চেয়ে ১২% বেশি।',
    bars: [['Dhanmondi', 21430], ['Mirpur 10', 15920], ['Uttara', 10860]], src: ['POS', '3 outlets', 'updated 2 min ago'], c: 'var(--green)' },
  { q: 'কোন কোন ওষুধের মেয়াদ ৯০ দিনের মধ্যে শেষ হবে?', en: 'Which medicines expire within 90 days?', bn: true,
    a: '৯০ দিনের মধ্যে মেয়াদ শেষ হবে এমন ১৪টি ব্যাচ আছে, মোট মূল্য ৳৩৮,৪৫০। সবচেয়ে বেশি মূল্যের তিনটি:',
    bars: [['Omeprazole 20 mg', 9800], ['Cetirizine 10 mg', 7350], ['Amoxicillin 500 mg', 6900]], src: ['Inventory', 'batch register'], c: 'var(--blue)' },
  { q: 'Which customers owe us more than ৳50,000?', en: 'Party ledger, all branches', bn: false,
    a: 'Six parties owe ৳4,82,300 in total. The oldest due is Rahman Construction at 94 days. The three largest:',
    bars: [['Rahman Construction', 142000], ['Sabbir Enterprise', 96500], ['Nur Traders', 78200]], src: ['Accounts', 'party ledger', 'ageing'], c: 'var(--red)' },
  { q: 'এই মাসে কারা ৩ বারের বেশি দেরিতে এসেছে?', en: 'Who was late more than 3 times this month?', bn: true,
    a: '৪ জন, সবাই উত্তরা আউটলেটের সন্ধ্যার শিফটে।',
    bars: [['Rakib H.', 6], ['Sumaiya A.', 5], ['Tanvir M.', 4], ['Jannat F.', 4]], unit: 'times', src: ['HRM', 'device punches'], c: 'var(--amber)' }
];

TI.saleFlow = [
  { t: '11:42:00 · Counter 1', h: 'A sale at the counter', p: 'Paracetamol, omeprazole, ORS and two more lines, paid by bKash. The receipt prints in under a second, internet or not.', c: 'var(--red)', code: 'POS' },
  { t: '11:42:01 · Inventory', h: 'Stock moves by batch', p: 'The earliest-expiring batch leaves first. Paracetamol falls below its reorder point, so a purchase order is drafted for the supplier.', c: 'var(--amber)', code: 'INV' },
  { t: '11:42:01 · Accounts', h: 'The books post themselves', p: 'A journal entry lands in Accounts: bKash wallet and discount debited, medicine sales credited. Nobody re-types the day from the khata.', c: 'var(--blue)', code: 'ACC' },
  { t: '11:42:02 · HRM', h: 'The cashier\'s target moves', p: 'Nusrat is at 82% of today\'s target. Her incentive accrues to this month\'s payroll on its own.', c: 'var(--cyan)', code: 'HRM' },
  { t: '18:30 · Owner\'s phone', h: 'The owner asks in Bangla', p: 'Triple i LLM answers from the same data, across every outlet, with the numbers behind it.', c: 'var(--green)', code: 'LLM' }
];
