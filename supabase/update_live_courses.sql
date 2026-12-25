-- For the existing live database. Run 002_course_modules.sql first.
-- THIS CHANGES PUBLISHED PAGES IMMEDIATELY. Fees and durations were confirmed in December 2026.
-- Batch dates and the Digital Marketing duration are not set: add them in the Table Editor.
-- Replaces summary, outcomes and syllabus. Fills duration, mode, fee and next batch only where they are empty.
begin;

update public.courses set
  summary = 'Learn to run the daily work of an Amazon seller: product hunting, sourcing, listings, shipments and PPC ads.',
  best_for = 'You want to work for Amazon sellers as a virtual assistant.',
  outcomes = array[
      'Research products and keywords with Helium 10, Jungle Scout, Merchant Words and Keepa.',
      'Find suppliers on Alibaba, compare quotes and work out the profit margin.',
      'Create and optimize listings, including variations.',
      'Set up automatic and manual PPC campaigns and read their reports.'
    ],
  syllabus = array[
      'Amazon and Seller Central',
      'Product hunting',
      'Keyword research',
      'Sourcing and logistics',
      'Listings and orders',
      'FBA shipments and stock',
      'PPC advertising',
      'Launch and ranking'
    ],
  modules = '[
  {
    "title": "Amazon and Seller Central",
    "topics": [
      "Introduction to Amazon",
      "Seller Central walkthrough",
      "Opening a case and communicating with Amazon",
      "Checking account health",
      "Checking and analyzing Amazon reports"
    ]
  },
  {
    "title": "Product hunting",
    "topics": [
      "Research tools: Jungle Scout, Merchant Words, Helium 10 and Keepa",
      "Product hunting criteria and techniques",
      "Recommended categories and products to avoid",
      "Gated and non-gated categories, and how to ungate"
    ]
  },
  {
    "title": "Keyword research",
    "topics": [
      "Keywords and search terms",
      "Finding the main keyword",
      "Finding the top 10 relevant keywords with Helium 10"
    ]
  },
  {
    "title": "Sourcing and logistics",
    "topics": [
      "Checking patents",
      "Sourcing on Alibaba and submitting an RFQ",
      "Choosing suppliers, ordering samples and negotiating",
      "Incoterms",
      "Calculating profit margin"
    ]
  },
  {
    "title": "Listings and orders",
    "topics": [
      "UPC codes and where to buy them",
      "Titles and descriptions",
      "Photography for Amazon",
      "Variation and me-too listings",
      "Fixing suppressed listings"
    ]
  },
  {
    "title": "FBA shipments and stock",
    "topics": [
      "Creating a shipment plan",
      "Managing FBA shipments",
      "Stock checking"
    ]
  },
  {
    "title": "PPC advertising",
    "topics": [
      "Creating PPC campaigns",
      "Automatic and manual campaigns",
      "ASIN and keyword targeting",
      "Reading advertising reports",
      "Optimizing campaigns"
    ]
  },
  {
    "title": "Launch and ranking",
    "topics": [
      "Pre-launch preparation",
      "Launch techniques",
      "ManyChat integration and Facebook ads",
      "Review strategy",
      "Creating coupons"
    ]
  }
]'::jsonb,
  duration = coalesce(duration, '1.5 months'),
  mode = coalesce(mode, 'In person'),
  fee_pkr = coalesce(fee_pkr, 14999),
  next_batch = coalesce(next_batch, null)
where slug = 'amazon-va';

update public.courses set
  summary = 'Plan, run and improve Facebook and Instagram ads, from your first page to retargeting and online store sales.',
  best_for = 'You want to run ads for clients or for your own business.',
  outcomes = array[
      'Set up a Facebook page, ad account and Ads Manager correctly.',
      'Choose the right objective and audience for a campaign.',
      'Run message, traffic, lead, engagement, catalogue and conversion ads.',
      'Install the Facebook Pixel, retarget visitors and read your results.'
    ],
  syllabus = array[
      'Marketing and freelancing basics',
      'Pages, ad accounts and Ads Manager',
      'First ads and audiences',
      'Messages, traffic and leads',
      'Instagram, WhatsApp and selling',
      'Pixel and online stores',
      'Retargeting and results',
      'Finding clients'
    ],
  modules = '[
  {
    "title": "Marketing and freelancing basics",
    "topics": [
      "What marketing and digital marketing are",
      "Scope of digital marketing in freelancing",
      "Strategy, ethics and client confidentiality",
      "Getting access to a client''s ad account"
    ]
  },
  {
    "title": "Pages, ad accounts and Ads Manager",
    "topics": [
      "Creating a Facebook page and ad account",
      "Payment cards, settings and billing",
      "Ad objectives",
      "Campaign, ad set and ad levels",
      "Ads Library and Ads Manager tools"
    ]
  },
  {
    "title": "First ads and audiences",
    "topics": [
      "Creating your first Facebook ad",
      "Page likes ads",
      "Custom audiences and audience research",
      "Ad policy, account quality and rejected ads",
      "Design overview with Canva"
    ]
  },
  {
    "title": "Messages, traffic and leads",
    "topics": [
      "Messages ads",
      "Traffic ads for websites, YouTube and WhatsApp",
      "Lead generation for real estate and other businesses",
      "Campaign budget optimization",
      "Saved audiences and duplicate ad sets"
    ]
  },
  {
    "title": "Instagram, WhatsApp and selling",
    "topics": [
      "Connecting Instagram and WhatsApp to your page",
      "WhatsApp Business for sales and support",
      "Events, post engagement ads and live sessions",
      "Marketing in Facebook Groups",
      "Catalogues and catalogue sales ads"
    ]
  },
  {
    "title": "Pixel and online stores",
    "topics": [
      "Installing the Facebook Pixel",
      "How an online store works, marketplaces and hosting",
      "Conversion ads for add to cart and purchase",
      "Carousel ads",
      "Creator Studio tools"
    ]
  },
  {
    "title": "Retargeting and results",
    "topics": [
      "Custom audiences and conversions",
      "Retargeting people who did not complete a purchase",
      "Product retargeting audiences",
      "Customizing columns to read results",
      "Canva in detail"
    ]
  },
  {
    "title": "Finding clients",
    "topics": [
      "Getting started on Fiverr",
      "Starting a social media agency",
      "Landing your first client",
      "Communication and selling"
    ]
  }
]'::jsonb,
  duration = coalesce(duration, null),
  mode = coalesce(mode, 'In person'),
  fee_pkr = coalesce(fee_pkr, 11999),
  next_batch = coalesce(next_batch, null)
where slug = 'digital-marketing';

update public.courses set
  summary = 'Keep a client''s books in QuickBooks Online, from chart of accounts and invoices to reconciliation and reports.',
  best_for = 'You like working with numbers, or have studied commerce or accounts.',
  outcomes = array[
      'Set up a company, its bank accounts and its chart of accounts.',
      'Record expenses, bills, invoices and journal entries.',
      'Categorize transactions, the largest part of this course.',
      'Reconcile bank and card accounts and prepare financial reports.'
    ],
  syllabus = array[
      'Introduction',
      'Company setup',
      'Bank data',
      'Expenses, bills and vendors',
      'Products, customers and invoices',
      'Categorizing transactions',
      'Reconciliation and reports'
    ],
  modules = '[
  {
    "title": "Introduction",
    "topics": [
      "QuickBooks Online compared with QuickBooks Desktop",
      "Scope of QuickBooks Online in freelancing",
      "Nature of the client''s business",
      "Packages, access and invitations"
    ]
  },
  {
    "title": "Company setup",
    "topics": [
      "Currency and settings",
      "Bank setup",
      "Reviewing the condition of a client''s books",
      "Preparing the chart of accounts",
      "Updating opening balances"
    ]
  },
  {
    "title": "Bank data",
    "topics": [
      "Uploading bank statements",
      "Syncing from an online bank"
    ]
  },
  {
    "title": "Expenses, bills and vendors",
    "topics": [
      "Expense or bill: which to use",
      "Creating expenses and journal entries",
      "Setting up vendors",
      "Creating and matching bills"
    ]
  },
  {
    "title": "Products, customers and invoices",
    "topics": [
      "Setting up products and items",
      "Inventory tracking",
      "Setting up customers",
      "Creating and matching invoices"
    ]
  },
  {
    "title": "Categorizing transactions",
    "topics": [
      "Transaction categorization and classification. This takes up 60 to 70% of the course focus"
    ]
  },
  {
    "title": "Reconciliation and reports",
    "topics": [
      "Bank and card reconciliation",
      "Financial reports",
      "Course overview, questions and answers"
    ]
  }
]'::jsonb,
  duration = coalesce(duration, '2 months'),
  mode = coalesce(mode, 'In person'),
  fee_pkr = coalesce(fee_pkr, 7999),
  next_batch = coalesce(next_batch, null)
where slug = 'quickbooks-online-bookkeeping';

update public.courses set
  summary = 'Practise the everyday tasks clients outsource: spreadsheets, file conversion, transcription, research and email.',
  best_for = 'You are new to freelancing and want a simple first skill.',
  outcomes = array[
      'Convert and organize data in Word, Excel and Google Sheets.',
      'Transcribe audio and collect data and leads from the web.',
      'Handle a client''s email and calendar.',
      'Work through a practical project and communicate with clients.'
    ],
  syllabus = array[
      'Introduction',
      'Data entry',
      'Transcription and research',
      'Admin support',
      'Working with clients'
    ],
  modules = '[
  {
    "title": "Introduction",
    "topics": [
      "Scope of VA and data entry in freelancing",
      "Introduction to VA work",
      "Organizing and planning"
    ]
  },
  {
    "title": "Data entry",
    "topics": [
      "Converting PDF to Word and Excel",
      "Typing practice and speed check",
      "Copy and paste work in Excel, Word and Google Sheets",
      "Google Sheets and Google Drive",
      "Data entry and VA projects"
    ]
  },
  {
    "title": "Transcription and research",
    "topics": [
      "Audio transcription",
      "Lead generation",
      "Data scraping and data mining",
      "Bulk email finding"
    ]
  },
  {
    "title": "Admin support",
    "topics": [
      "Email handling",
      "Email drafting",
      "Calendar management"
    ]
  },
  {
    "title": "Working with clients",
    "topics": [
      "Practical project example",
      "Communication with clients",
      "Course overview, questions and answers"
    ]
  }
]'::jsonb,
  duration = coalesce(duration, '1.5 months'),
  mode = coalesce(mode, 'In person'),
  fee_pkr = coalesce(fee_pkr, 4999),
  next_batch = coalesce(next_batch, null)
where slug = 'data-entry-va';

update public.courses set
  summary = 'Build an Upwork profile, choose the right jobs, write cover letters and handle clients professionally.',
  best_for = 'You already have a skill and need to find clients for it.',
  outcomes = array[
      'Identify your strengths and choose the skills to offer.',
      'Set up a profile with the right keywords and description.',
      'Judge a job by its client details, status and rate.',
      'Write a cover letter and communicate with clients through a project.'
    ],
  syllabus = array[
      'Getting started',
      'Your profile',
      'Finding work',
      'Applying',
      'Working with clients'
    ],
  modules = '[
  {
    "title": "Getting started",
    "topics": [
      "About Upwork",
      "Analyzing your strengths and choosing skills"
    ]
  },
  {
    "title": "Your profile",
    "topics": [
      "Setting up your profile",
      "Keywords",
      "Profile description"
    ]
  },
  {
    "title": "Finding work",
    "topics": [
      "Connects and client invites",
      "Job search",
      "Types of project",
      "Client details, job status and hourly rate",
      "Which countries to target, and time differences"
    ]
  },
  {
    "title": "Applying",
    "topics": [
      "Cover letter and template",
      "What to include as an attachment"
    ]
  },
  {
    "title": "Working with clients",
    "topics": [
      "Communicating with different types of client",
      "Handling conflict on fixed-price projects",
      "Desktop timer",
      "Overview and questions"
    ]
  }
]'::jsonb,
  duration = coalesce(duration, '1.5 months'),
  mode = coalesce(mode, 'In person'),
  fee_pkr = coalesce(fee_pkr, 5999),
  next_batch = coalesce(next_batch, null)
where slug = 'upwork-freelancing';

commit;
