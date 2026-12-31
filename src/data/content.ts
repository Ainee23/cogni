// Coggnisphere Corporate Training & Business Solutions Data Architecture

export const SITE_CONFIG = {
  brandName: 'COGGNISPHERE',
  tagline: 'PRACTICAL TRAINING & BUSINESS SOLUTIONS',
  email: 'hello@coggnisphere.com',
  phone: '+91 97243 26314',
  address: 'Corporate Training Center, Business District',
  availability: 'Available for Corporate Training & Business Automation Projects',
};

export const NAV_ITEMS = [
  { name: 'Home', target: 'hero' },
  { name: 'Services', target: 'services' },
  { name: 'Training Journey', target: 'training-journey' },
  { name: 'Gallery', target: 'gallery' },
  { name: 'Trainers', target: 'trainers' },
  { name: 'Testimonials', target: 'testimonials' },
  { name: 'Contact', target: 'contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'CORPORATE TRAINING • BUSINESS AUTOMATION • CONSULTATION',
  headline: 'Practical Training and Business Solutions for Modern Teams',
  description:
    'We help businesses improve employee skills, automate daily work, strengthen sales performance, understand data, and support workplace wellbeing.',
  primaryCta: 'Explore Our Services',
  secondaryCta: 'Book a Consultation',
  heroServices: [
    { id: 'ai-training', name: 'AI Training', icon: 'Bot' },
    { id: 'business-automation', name: 'Business Automation', icon: 'Zap' },
    { id: 'sales-training', name: 'Sales Training', icon: 'TrendingUp' },
    { id: 'advanced-excel', name: 'Advanced Excel', icon: 'FileSpreadsheet' },
    { id: 'power-bi', name: 'Power BI', icon: 'BarChart3' },
    { id: 'mental-wellness', name: 'Mental Wellness', icon: 'HeartHandshake' },
  ],
  roles: ['Learn AI', 'Automate Work', 'Build Better', 'Grow Smarter'],
  rolePrefix: 'We help businesses',
  supportingNote: 'Practical training and digital solutions designed for real business use.',
};

export const TRUSTED_CLIENTS = {
  heading: 'Trusted by Growing Businesses',
  logos: [
    { name: 'Nexus Logistics', badge: 'Logistics & Supply', icon: 'Ship' },
    { name: 'Apex Financial', badge: 'Banking & Finance', icon: 'Landmark' },
    { name: 'Vanguard Retail', badge: 'Omnichannel Retail', icon: 'ShoppingBag' },
    { name: 'Horizon Healthcare', badge: 'Health & Medical', icon: 'Cross' },
    { name: 'Stellar Tech', badge: 'Software & SaaS', icon: 'Cpu' },
    { name: 'Crest Realty', badge: 'Real Estate & Infra', icon: 'Building2' },
  ],
};

export interface ServiceDetail {
  id: string;
  name: string;
  shortDescription: string;
  completeDescription: string;
  topicsCovered: string[];
  whoShouldAttend: string[];
  availableFormats: string[];
  businessBenefits: string[];
  duration: string;
  ctaText: string;
  dropdownValue: string;
  image: string;
  icon: string;
}

export const MAIN_SERVICES: {
  sectionHeading: string;
  sectionDescription: string;
  services: ServiceDetail[];
} = {
  sectionHeading: 'Services Designed for Your Business and Employees',
  sectionDescription:
    'Explore our corporate training and business improvement services. Select any service to view complete details.',
  services: [
    {
      id: 'ai-training',
      name: 'AI Training for Employees',
      shortDescription:
        'Help employees use ChatGPT, Gemini, AI assistants, image-generation tools, and other modern AI platforms in their daily work.',
      completeDescription:
        'Practical AI training that helps employees understand and use modern AI tools safely and effectively in their daily work. The program should focus on real workplace tasks rather than technical theory.',
      topicsCovered: [
        'ChatGPT and Gemini fundamentals',
        'Professional email drafting',
        'Report and proposal creation',
        'AI-assisted research',
        'Presentation preparation',
        'Meeting and document summarization',
        'Image generation',
        'Prompt writing basics',
        'Responsible and secure use of AI',
      ],
      whoShouldAttend: [
        'Sales teams',
        'HR teams',
        'Marketing teams',
        'Managers',
        'Administration staff',
        'Customer support teams',
        'Business owners',
      ],
      availableFormats: [
        'On-site corporate training',
        'Online training',
        'Short workshops',
        'Department-specific sessions',
        'Customized company programs',
      ],
      businessBenefits: [
        'Faster daily work',
        'Better communication',
        'Improved content quality',
        'Reduced repetitive effort',
        'More confident AI adoption',
      ],
      duration: 'Half-day workshops to multi-week modular programs',
      ctaText: 'Enquire About AI Training',
      dropdownValue: 'AI Training for Employees',
      image: '/services/service-ai-training.webp',
      icon: 'Bot',
    },
    {
      id: 'business-automation',
      name: 'Business Automation',
      shortDescription:
        'Automate enquiries, emails, reports, follow-ups, document processing, CRM updates, and repetitive business operations.',
      completeDescription:
        'Customized automation solutions that reduce repetitive manual work and improve the speed, consistency, and visibility of business processes.',
      topicsCovered: [
        'Customer enquiry automation',
        'Email and follow-up automation',
        'CRM updates',
        'Lead distribution',
        'Document processing',
        'Report generation',
        'Meeting scheduling',
        'Internal notifications',
        'Data movement between business tools',
        'Workflow tracking',
      ],
      whoShouldAttend: [
        'Sales teams',
        'Operations teams',
        'Administration teams',
        'Customer support teams',
        'HR teams',
        'Management',
      ],
      availableFormats: [
        'Business process consultation',
        'Workflow analysis',
        'Custom automation setup',
        'Integration support',
        'Employee training',
        'Ongoing support',
      ],
      businessBenefits: [
        'Less manual data entry',
        'Faster customer responses',
        'Fewer missed tasks',
        'Consistent follow-ups',
        'Improved operational visibility',
        'More employee time for important work',
      ],
      duration: 'Custom implementation timeline based on workflow scope',
      ctaText: 'Discuss Business Automation',
      dropdownValue: 'Business Automation',
      image: '/services/service-automation.webp',
      icon: 'Zap',
    },
    {
      id: 'sales-training',
      name: 'Sales Training',
      shortDescription:
        'Improve employee communication, customer handling, negotiation, lead conversion, follow-up, and closing skills.',
      completeDescription:
        'Practical sales training designed to improve employee confidence, communication, customer handling, follow-up discipline, negotiation, and conversions.',
      topicsCovered: [
        'Sales communication',
        'Understanding customer needs',
        'Lead qualification',
        'Product presentation',
        'Objection handling',
        'Negotiation',
        'Follow-up techniques',
        'Customer relationship building',
        'Closing methods',
        'Sales team discipline',
      ],
      whoShouldAttend: [
        'Sales executives',
        'Business development teams',
        'Customer-facing employees',
        'Relationship managers',
        'Sales managers',
        'Founders and business owners',
      ],
      availableFormats: [
        'On-site sales workshops',
        'Online sessions',
        'Team coaching',
        'Customized sales programs',
        'Role-play sessions',
      ],
      businessBenefits: [
        'Better customer conversations',
        'Stronger follow-ups',
        'Improved conversion potential',
        'More confident sales teams',
        'Consistent sales processes',
      ],
      duration: '1-Day intensive workshop to 4-week structured coaching',
      ctaText: 'Enquire About Sales Training',
      dropdownValue: 'Sales Training',
      image: '/services/service-sales-training.webp',
      icon: 'TrendingUp',
    },
    {
      id: 'advanced-excel',
      name: 'Advanced Excel Training',
      shortDescription:
        'Train employees in advanced formulas, Pivot Tables, dashboards, data analysis, reporting, and Excel automation.',
      completeDescription:
        'Hands-on Excel training that helps employees organize data, automate calculations, create reports, and work more efficiently with business information.',
      topicsCovered: [
        'Advanced formulas and functions',
        'Lookup functions',
        'Pivot Tables',
        'Data cleaning',
        'Conditional formatting',
        'Charts',
        'Business dashboards',
        'Reporting templates',
        'Data validation',
        'Excel productivity techniques',
        'Basic automation where relevant',
      ],
      whoShouldAttend: [
        'Accounts teams',
        'HR teams',
        'Sales teams',
        'Operations teams',
        'Administrative staff',
        'Analysts',
        'Managers',
      ],
      availableFormats: [
        'Beginner-to-advanced programs',
        'On-site training',
        'Online training',
        'Department-specific workshops',
        'Customized company datasets',
      ],
      businessBenefits: [
        'Faster reporting',
        'Reduced manual calculation',
        'Cleaner data',
        'Better analysis',
        'Improved employee productivity',
      ],
      duration: '2-Day masterclass or custom multi-session tracks',
      ctaText: 'Enquire About Excel Training',
      dropdownValue: 'Advanced Excel Training',
      image: '/services/service-excel.webp',
      icon: 'FileSpreadsheet',
    },
    {
      id: 'power-bi',
      name: 'Power BI Training',
      shortDescription:
        'Teach employees to create interactive dashboards, analyse business data, prepare visual reports, and make better decisions.',
      completeDescription:
        'Practical Power BI training that helps employees convert raw business data into clear, interactive dashboards and useful management reports.',
      topicsCovered: [
        'Power BI interface',
        'Data import',
        'Data cleaning',
        'Data relationships',
        'Basic data modelling',
        'Dashboard creation',
        'Charts and visualizations',
        'Filters and slicers',
        'Report publishing',
        'Business KPI tracking',
        'Introduction to DAX where appropriate',
      ],
      whoShouldAttend: [
        'Analysts',
        'Managers',
        'Finance teams',
        'Sales teams',
        'Operations teams',
        'MIS teams',
        'Business owners',
      ],
      availableFormats: [
        'On-site training',
        'Online sessions',
        'Short dashboard workshops',
        'Customized business-data training',
        'Beginner and intermediate programs',
      ],
      businessBenefits: [
        'Better visibility of business data',
        'Faster reporting',
        'Clear KPI tracking',
        'Improved decision-making',
        'More professional dashboards',
      ],
      duration: '3-Day immersive bootcamp or customized schedule',
      ctaText: 'Enquire About Power BI Training',
      dropdownValue: 'Power BI Training',
      image: '/services/service-powerbi.webp',
      icon: 'BarChart3',
    },
    {
      id: 'mental-wellness',
      name: 'Mental Wellness Programs',
      shortDescription:
        'Conduct practical sessions focused on stress management, emotional wellbeing, workplace communication, productivity, and healthy work environments.',
      completeDescription:
        'Professional workplace wellness sessions that help employees understand stress, emotional wellbeing, communication, resilience, and healthy workplace habits.',
      topicsCovered: [
        'Workplace stress management',
        'Emotional awareness',
        'Work-life balance',
        'Healthy communication',
        'Managing pressure',
        'Building resilience',
        'Team wellbeing',
        'Mindfulness basics',
        'Preventing burnout',
        'Creating supportive workplace cultures',
      ],
      whoShouldAttend: [
        'Employees',
        'Team leaders',
        'Managers',
        'HR teams',
        'Leadership groups',
        'Entire departments',
      ],
      availableFormats: [
        'Corporate wellness workshops',
        'Group sessions',
        'Awareness programs',
        'Interactive activities',
        'Customized company programs',
      ],
      businessBenefits: [
        'Improved employee awareness',
        'Healthier workplace communication',
        'Better stress management',
        'Stronger team relationships',
        'Improved employee engagement',
      ],
      duration: 'Half-day interactive workshops & quarterly wellness tracks',
      ctaText: 'Enquire About Wellness Programs',
      dropdownValue: 'Mental Wellness Programs',
      image: '/services/service-wellness.webp',
      icon: 'HeartHandshake',
    },
  ],
};

export const TRAINING_JOURNEY_CONTENT = {
  heading: 'How We Train Your Employees',
  subHeading:
    'A simple, structured training process designed to improve employee skills and deliver measurable business outcomes.',
  steps: [
    {
      step: '01',
      title: 'Business Understanding',
      summary:
        'Before any training begins, we understand your company, industry, employees, and business objectives.',
      details: [
        'Initial consultation',
        'Department discussions',
        'Business objectives',
        'Current workflow understanding',
      ],
    },
    {
      step: '02',
      title: 'Employee Skill Assessment',
      summary:
        'We identify existing knowledge levels and understand where improvement is needed.',
      details: [
        'Skill evaluation',
        'Team capability review',
        'Department-wise analysis',
        'Learning objectives',
      ],
    },
    {
      step: '03',
      title: 'Customized Training Program',
      summary:
        'Every company receives a training plan designed specifically for its employees and business goals.',
      details: [
        'Course planning',
        'Customized modules',
        'Flexible schedules',
        'Department-specific content',
      ],
    },
    {
      step: '04',
      title: 'Interactive Learning Sessions',
      summary:
        'Employees participate in practical workshops with demonstrations, discussions, and real business examples.',
      details: [
        'Live demonstrations',
        'Real-world examples',
        'Interactive activities',
        'Question & Answer sessions',
      ],
    },
    {
      step: '05',
      title: 'Practical Hands-on Experience',
      summary:
        'Employees immediately apply what they learn using practical exercises and business scenarios.',
      details: [
        'Practice exercises',
        'Team activities',
        'Case studies',
        'Live problem solving',
      ],
    },
    {
      step: '06',
      title: 'Ongoing Support',
      summary:
        'Even after training, we help businesses continue learning and implementing new skills.',
      details: [
        'Follow-up sessions',
        'Additional guidance',
        'Refresher workshops',
        'Continuous improvement',
      ],
    },
  ],
  bottomCta: {
    heading: 'Ready to Upskill Your Team?',
    btnText: 'Book Your Corporate Training Consultation',
  },
};

export const GALLERY_CONTENT = {
  heading: 'Inside Our Corporate Training Sessions',
  description:
    'Explore authentic moments from our corporate workshops, employee training programs, executive seminars, and interactive business learning sessions.',
  images: [
    {
      id: 'g1',
      title: 'Interactive Team Empowerment',
      category: 'Corporate Training',
      caption: 'High-energy interactive corporate workshop with participants celebrating milestone breakthroughs.',
      url: '/gallery/workshop-01.webp',
      alt: 'Corporate training participants raising hands in enthusiastic interactive session',
      objectPosition: 'center 20%',
    },
    {
      id: 'g2',
      title: 'Leadership & Motivation Energizer',
      category: 'Leadership Seminar',
      caption: 'Stage leadership and team motivation session fostering synergy and collaboration.',
      url: '/gallery/workshop-02.webp',
      alt: 'Corporate leadership team energized on stage during workshop',
      objectPosition: 'center 20%',
    },
    {
      id: 'g3',
      title: 'Advanced Business Workshop',
      category: 'Corporate Workshop',
      caption: 'Live classroom-style corporate training session with interactive audio-visual demonstrations.',
      url: '/gallery/workshop-03.webp',
      alt: 'Employees and trainer in live interactive workshop hall',
      objectPosition: 'center 15%',
    },
    {
      id: 'g4',
      title: 'Corporate Honor & Facilitation',
      category: 'Milestone Recognition',
      caption: 'Executive honors and felicitation ceremony celebrating organizational learning milestones.',
      url: '/gallery/workshop-04.webp',
      alt: 'Trainer being honored with traditional garland at corporate facilitation',
      objectPosition: 'center 25%',
    },
    {
      id: 'g5',
      title: 'Executive Leadership Meetup',
      category: 'Executive Training',
      caption: 'Corporate leadership gathering and strategic exchange between industry leaders.',
      url: '/gallery/workshop-05.webp',
      alt: 'Executive participants networking during training session break',
      objectPosition: 'center 22%',
    },
    {
      id: 'g6',
      title: 'Communication & Influence Session',
      category: 'Soft Skills',
      caption: 'Dynamic public speaking and influence workshop conducted for corporate professionals.',
      url: '/gallery/workshop-06.webp',
      alt: 'Trainer addressing attentive corporate audience with microphone',
      objectPosition: 'center 12%',
    },
    {
      id: 'g7',
      title: 'Workforce Upskilling Seminar',
      category: 'Corporate Seminar',
      caption: 'Full-house corporate seminar delivering actionable operational and digital tools.',
      url: '/gallery/workshop-07.webp',
      alt: 'Full classroom of corporate employees attending upskilling training',
      objectPosition: 'center 25%',
    },
    {
      id: 'g8',
      title: 'Strategy & Growth Keynote',
      category: 'Strategy Keynote',
      caption: 'Keynote address outlining strategic execution frameworks and team productivity.',
      url: '/gallery/workshop-08.webp',
      alt: 'Trainer presenting strategic growth models on whiteboard and projection screen',
      objectPosition: 'center 15%',
    },
    {
      id: 'g9',
      title: 'Business Communication Skills',
      category: 'Communication Skills',
      caption: 'Comprehensive masterclass on verbal, non-verbal, and visual business communication.',
      url: '/gallery/workshop-09.webp',
      alt: 'Presentation screen detailing verbal, non-verbal and visual communication',
      objectPosition: 'center 25%',
    },
    {
      id: 'g10',
      title: 'Behavioral Matrix & Leadership',
      category: 'Behavioral Training',
      caption: 'In-depth behavioral personality and leadership matrix training for team managers.',
      url: '/gallery/workshop-10.webp',
      alt: 'Trainer presenting personality extrovert-introvert behavioral matrix',
      objectPosition: 'center 10%',
    },
    {
      id: 'g11',
      title: 'Employee Development Program',
      category: 'Skill Development',
      caption: 'Interactive training hall session focused on practical skill-building and workplace excellence.',
      url: '/gallery/workshop-11.webp',
      alt: 'Auditorium filled with employees attending professional development workshop',
      objectPosition: 'center 15%',
    },
    {
      id: 'g12',
      title: 'Keynote & Inspirational Session',
      category: 'Keynote Address',
      caption: 'Engaging keynote speech inspiring teams toward higher performance standards.',
      url: '/gallery/workshop-12.webp',
      alt: 'Lead trainer delivering keynote address with microphone',
      objectPosition: 'center 15%',
    },
    {
      id: 'g13',
      title: 'Felicitation & Partner Recognition',
      category: 'Partner Recognition',
      caption: 'Honoring corporate training facilitators and enterprise partners after workshop completion.',
      url: '/gallery/workshop-13.webp',
      alt: 'Corporate partners and trainer presenting bouquet during celebration',
      objectPosition: 'center 15%',
    },
    {
      id: 'g14',
      title: 'Stage Felicitation Ceremony',
      category: 'Corporate Event',
      caption: 'Presenter receiving floral honors and formal recognition at enterprise summit.',
      url: '/gallery/workshop-14.webp',
      alt: 'Stage felicitation ceremony honoring the corporate trainer',
      objectPosition: 'center 18%',
    },
    {
      id: 'g15',
      title: 'Product Strategy & Market Alignment',
      category: 'Business Strategy',
      caption: 'Interactive product cycle planning and market strategy workshop with corporate teams.',
      url: '/gallery/workshop-15.webp',
      alt: 'Trainer explaining seasonal product strategy on large projection screen',
      objectPosition: 'center 20%',
    },
  ],
};

export const TRAINERS_CONTENT = {
  heading: 'Meet Our Trainers',
  description:
    'Meet the professionals who deliver practical AI, Power BI, Sales & Marketing, Leadership, and Mental Wellness training programs.',
  trainers: [
    {
      id: 't1',
      name: 'Nilay Shah',
      designation: 'Corporate Trainer & Excel Expert',
      expertise: 'Advanced MS Excel, Power BI & Financial Analytics',
      profile:
        '22+ years of corporate training experience. Has trained 25,000+ employees and 10,000+ professionals across 50+ leading organizations including Asian Paints, L&T, Tata Motors & Sun Pharma.',
      image: '/trainers/nilay-shah.webp',
      experienceYears: '22+ Years Experience',
      studentsTrained: '25,000+ Corporate Employees',
      topClients: ['Asian Paints', 'Larsen & Toubro', 'Tata Motors', 'Sun Pharma', 'Adani Group'],
      coreTracks: [
        'Power BI Executive Interactive Dashboards',
        'Advanced MS Excel Automation & Power Query',
        'Financial Modeling & Business Analytics',
        'Data Visualization for Senior Decision Makers',
      ],
      targetAudience: ['Finance & Accounting Teams', 'MIS Executives', 'Operations Leads', 'Business Analysts'],
      certifications: ['Master Microsoft Excel Specialist', 'Corporate Business Analytics Facilitator'],
    },
    {
      id: 't2',
      name: 'Coach Mrugesh Chaudhari',
      designation: 'Business Growth & Leadership Coach',
      expertise: 'Sales Strategy, Goal Setting & Business Scaling',
      profile:
        'Founder of Mirror U. Expert in sales transformation, high-impact goal setting, team building, branding, and revenue systems designed to scale businesses and empower leaders.',
      image: '/trainers/mrugesh-chaudhari-portrait.webp',
      experienceYears: '15+ Years Experience',
      studentsTrained: '12,000+ Business Leaders',
      topClients: ['Apex Enterprises', 'GrowthPoint Labs', 'Vanguard Media', 'Prime Retail Chain'],
      coreTracks: [
        'B2B Enterprise Sales Conversion Systems',
        'High-Impact Executive Goal Setting & OKRs',
        'Leadership Psychology & Team Motivation',
        'Brand Positioning & Revenue Acceleration',
      ],
      targetAudience: ['Sales Leaders', 'Entrepreneurs', 'Founders & Directors', 'Revenue Teams'],
      certifications: ['Certified Executive Growth Coach', 'Master Sales Strategist'],
    },
    {
      id: 't3',
      name: 'Yash Sir',
      designation: 'Lead AI & Generative AI Expert',
      expertise: 'ChatGPT, AI Tools, LLMs & Enterprise AI Integration',
      profile:
        'Senior AI Educator & Specialist in corporate AI adoption. Conducts practical hands-on training teaching teams how to leverage Generative AI, prompt engineering, and AI automation in daily workflows.',
      image: '/trainers/yash-sir.webp',
      experienceYears: '8+ Years Tech & AI Leadership',
      studentsTrained: '8,500+ Professionals Upskilled',
      topClients: ['TechPulse Global', 'Nexus Digital', 'FinTech Solvers', 'InnovateX Solutions'],
      coreTracks: [
        'Enterprise ChatGPT & Gemini Workflows',
        'Custom Prompt Engineering for Departments',
        'AI-Powered Content & Presentation Creation',
        'Workflow Automation with Zapier & Make',
      ],
      targetAudience: ['Operations Teams', 'Marketing & Content Teams', 'HR Executives', 'Tech Professionals'],
      certifications: ['Generative AI Solution Architect', 'Applied Machine Learning Specialist'],
    },
    {
      id: 't4',
      name: 'Dipak Sir',
      designation: 'Sales & Marketing Corporate Specialist',
      expertise: 'B2B Sales Growth, Lead Generation & Marketing Strategy',
      profile:
        'Corporate Sales & Marketing Expert. Specializes in designing high-converting sales pipelines, customer acquisition frameworks, digital marketing strategies, and closing high-value deals.',
      image: '/trainers/dipak-sir.webp',
      experienceYears: '12+ Years Corporate Sales',
      studentsTrained: '9,000+ Sales Professionals',
      topClients: ['Starlight Distribution', 'Metro Trading', 'Zenith Logistics', 'Aura Corp'],
      coreTracks: [
        'B2B Cold Calling & Outreach Automation',
        'Objection Handling & High-Value Negotiation',
        'Digital Lead Generation Funnels',
        'Client Retention & Account Management',
      ],
      targetAudience: ['Business Development Executives', 'Sales Managers', 'Telecallers', 'Account Leads'],
      certifications: ['Advanced B2B Sales Master', 'Digital Revenue Optimization Expert'],
    },
    {
      id: 't5',
      name: 'Pragnesh Raval',
      designation: 'Modern Mental Health Monk & Coach',
      expertise: 'Mental Wellness, Stress Management & NLP Coaching',
      profile:
        'Holistic mental wellness coach and certified NLP Practitioner. Combines traditional mindfulness with modern behavioral science to overcome stress, build mental resilience, and unlock peak professional performance.',
      image: '/trainers/pragnesh-raval.webp',
      experienceYears: '14+ Years Mindset Coaching',
      studentsTrained: '15,000+ Individuals & Executives',
      topClients: ['Global Infotech', 'Zenith Health', 'Apex Retail', 'Summit Capital'],
      coreTracks: [
        'Workplace Stress Resilience & Mindfulness',
        'Neuro-Linguistic Programming (NLP) for Peak Performance',
        'Burnout Prevention for Fast-Paced Teams',
        'Emotional Intelligence & Conflict Resolution',
      ],
      targetAudience: ['Corporate Teams', 'HR Departments', 'Executive Managers', 'Customer Support Staff'],
      certifications: ['Certified Master NLP Practitioner', 'Holistic Wellness & Mindfulness Trainer'],
    },
  ],
};

export const WHY_CHOOSE_US_CONTENT = {
  heading: 'Why Businesses Choose Us',
  subtitle: 'We combine practical AI training, business automation, and custom digital development to help companies work smarter.',
  eyebrow: 'Why Choose Us',
  headingLine1: 'Why Businesses Choose',
  headingLine2: 'Coggnisphere',
  features: [
    {
      id: 'w1',
      title: 'Practical Training',
      description: 'Employees learn through real business examples and hands-on activities.',
      icon: 'Target',
      iconName: 'Target',
      deepDive: 'We believe training is ineffective if employees cannot apply it immediately. Every module uses actual business spreadsheets, email drafts, CRM workflows, and live documents rather than abstract slide theories.',
      keyBenefits: [
        'Zero abstract theory—100% workplace-focused labs',
        'Real company case studies and live prompt tests',
        'Immediate boost in day-to-day employee productivity',
        'Interactive Q&A tailored to employee bottlenecks',
      ],
      deliverables: [
        'Hands-on Lab Workbooks',
        'Ready-to-use Prompt Templates',
        'Post-training Cheat Sheets',
      ],
      impactMetric: '⚡ 60% Faster Turnaround on Daily Tasks',
    },
    {
      id: 'w2',
      title: 'Customized for Your Business',
      description: 'Training and solutions can be adapted to each company, team, and department.',
      icon: 'Sliders',
      iconName: 'GraduationCap',
      deepDive: 'No two companies are alike. We design tailored curriculums and workflows that integrate directly with your company software, organizational hierarchy, and industry compliance requirements.',
      keyBenefits: [
        'Customized case studies using your actual industry data',
        'Role-specific training tracks for sales, HR, finance, and ops',
        'Flexible delivery formats (on-site, live virtual, or hybrid)',
        'Scalable modules for small teams or enterprise cohorts',
      ],
      deliverables: [
        'Department-specific Training Modules',
        'Customized Workflow Playbooks',
        'Tailored Practice Datasets',
      ],
      impactMetric: '🎯 100% Relevant to Your Tech Stack',
    },
    {
      id: 'w3',
      title: 'Experienced Trainers',
      description: 'Sessions are delivered by professionals with practical subject knowledge.',
      icon: 'UserCheck',
      iconName: 'Cpu',
      deepDive: 'Our faculty brings over 50+ combined years of corporate experience, having trained 60,000+ employees across Fortune 500 companies, multinational enterprises, and high-growth businesses.',
      keyBenefits: [
        'Trainers with 15–22+ years of real corporate battlefield experience',
        'Mentorship from founders, lead AI architects, and Excel masters',
        'Engaging presentation style packed with humor and practical analogies',
        'Proven track record across leading brands like Asian Paints and L&T',
      ],
      deliverables: [
        'Direct Access to Senior Faculty',
        'Trainer-curated Reference Guides',
        'Industry Best Practice Blueprints',
      ],
      impactMetric: '⭐ 4.9/5.0 Average Participant Satisfaction',
    },
    {
      id: 'w4',
      title: 'Hands-on Workshops',
      description: 'Programs focus on participation, demonstrations, exercises, and real workplace tasks.',
      icon: 'Laptop',
      iconName: 'Layout',
      deepDive: 'Participants do not just listen—they open their laptops, write prompts, build automated flows, and construct interactive dashboards during the live sessions with instant instructor guidance.',
      keyBenefits: [
        'Interactive live coding and dashboard building',
        'Simulated real-world business scenarios & roleplays',
        'Instant instructor feedback on participant work',
        'High energy, interactive hall and classroom atmosphere',
      ],
      deliverables: [
        'Live Completed Project Files',
        'Interactive Exercise Sandboxes',
        'Standard Operating Procedure Checklists',
      ],
      impactMetric: '🚀 95% Immediate Task Mastery Rate',
    },
    {
      id: 'w5',
      title: 'Business-Focused Learning',
      description: 'Every session is designed around useful employee skills and measurable workplace improvements.',
      icon: 'TrendingUp',
      iconName: 'Handshake',
      deepDive: 'Our core focus is measurable return on investment (ROI). We track turnaround speed, automation rate, error reduction, and sales conversion velocity before and after every training engagement.',
      keyBenefits: [
        'Clear KPI alignment with management goals',
        'Measurable reduction in manual repetitive hours',
        'Increased employee morale and digital confidence',
        'Direct acceleration in customer response velocity',
      ],
      deliverables: [
        'Pre & Post Training KPI Audit',
        'Executive ROI Summary Report',
        'Productivity Acceleration Roadmap',
      ],
      impactMetric: '📈 35%+ Increase in Team Output',
    },
    {
      id: 'w6',
      title: 'Continued Support',
      description: 'Support can be provided after training or automation implementation where included in the service agreement.',
      icon: 'Headphones',
      iconName: 'TrendingUp',
      deepDive: 'Learning does not end when the workshop closes. We provide dedicated follow-up clinics, refresher sessions, and asynchronous troubleshooting support to ensure new habits stick.',
      keyBenefits: [
        '30/60-day post-training refresher clinics',
        'Dedicated troubleshooting channel for trained teams',
        'Periodic workflow audits and optimization tips',
        'Long-term enterprise partnership and technology updates',
      ],
      deliverables: [
        'Follow-up Review Sessions',
        'Updated Prompt & Automation Packs',
        'Continuous Improvement Consultation',
      ],
      impactMetric: '🛡️ 90-Day Retention & Adoption Guarantee',
    },
  ],
};

export const TESTIMONIALS_CONTENT = {
  heading: 'What Our Clients Say',
  testimonials: [
    {
      id: 'test-1',
      clientName: 'Rajesh Nair',
      designation: 'Head of Operations',
      companyName: 'Apex Financial Services',
      rating: 5,
      service: 'AI Training for Employees',
      outcomeMetric: '⚡ 60% Faster Document Summaries',
      verified: true,
      location: 'Mumbai, India',
      feedback:
        'The AI training for our admin and finance teams transformed how quickly we draft proposals and summarize compliance documents. Practical and immediately useful.',
      avatar: '/departments/department-management-india.webp',
    },
    {
      id: 'test-2',
      clientName: 'Siddharth Roy',
      designation: 'Sales Director',
      companyName: 'Nexus Logistics',
      rating: 5,
      service: 'Sales & Negotiation Training',
      outcomeMetric: '📈 28% Faster Follow-up Speed',
      verified: true,
      location: 'Bengaluru, India',
      feedback:
        'Our sales team completed the Sales & Negotiation workshop. We saw an immediate improvement in follow-up discipline and lead conversion rates within two weeks.',
      avatar: '/departments/department-sales-india.webp',
    },
    {
      id: 'test-3',
      clientName: 'Meera Iyer',
      designation: 'HR Manager',
      companyName: 'Horizon Healthcare',
      rating: 5,
      service: 'Corporate Mental Wellness',
      outcomeMetric: '🧠 95% Employee Well-being Score',
      verified: true,
      location: 'Hyderabad, India',
      feedback:
        'The Mental Wellness program was practical, engaging, and deeply appreciated by our staff. It gave our managers concrete tools to manage pressure and build resilience.',
      avatar: '/departments/department-hr-india.webp',
    },
    {
      id: 'test-4',
      clientName: 'Vikram Sethi',
      designation: 'VP of Technology',
      companyName: 'Stellar Tech Solutions',
      rating: 5,
      service: 'Business Automation',
      outcomeMetric: '🛠️ 15+ Hours Saved Weekly',
      verified: true,
      location: 'Pune, India',
      feedback:
        'Coggnisphere automated our multi-department onboarding and approval pipelines. The workflow cut turnaround delays drastically without any software friction.',
      avatar: '/departments/department-administration-india.webp',
    },
    {
      id: 'test-5',
      clientName: 'Ananya Deshmukh',
      designation: 'Analytics Lead',
      companyName: 'Vanguard Retail',
      rating: 5,
      service: 'Power BI & Advanced Excel',
      outcomeMetric: '📊 Automated Executive Dashboards',
      verified: true,
      location: 'Delhi NCR, India',
      feedback:
        'Our managers went from wrestling with broken spreadsheets to building live interactive Power BI dashboards. The training was custom-tailored to our retail inventory data.',
      avatar: '/departments/department-marketing-india.webp',
    },
    {
      id: 'test-6',
      clientName: 'Karan Malhotra',
      designation: 'Customer Success Head',
      companyName: 'Crest Realty Global',
      rating: 5,
      service: 'AI Training for Employees',
      outcomeMetric: '⚡ 3x Enquiry Response Velocity',
      verified: true,
      location: 'Ahmedabad, India',
      feedback:
        'Our client support team now resolves tenant queries and documentation requests in minutes with customized AI prompt systems. Outstanding workshop!',
      avatar: '/departments/department-support-india.webp',
    },
  ],
};

export const CONTACT_CONTENT = {
  heading: 'Find the Right Training or Solution for Your Team',
  description:
    'Tell us about your business requirements, and our team will recommend the most suitable training program or automation solution.',
  serviceOptions: [
    'AI Training for Employees',
    'Business Automation',
    'Sales Training',
    'Advanced Excel Training',
    'Power BI Training',
    'Mental Wellness Programs',
    'General Consultation',
  ],
};

export const FOOTER_CONTENT = {
  marquee: 'INTELLIGENCE, INSTALLED. • TRAIN. AUTOMATE. BUILD. • ',
  eyebrow: 'READY TO START?',
  headingLine1: 'Make AI ',
  headingLineHighlight: 'Useful',
  headingLine2: ' for Your Business.',
  description:
    'Train your employees, automate repetitive work, and build digital solutions designed around the way your business operates.',
  primaryCta: 'Book a Consultation',
  whatsappLabel: 'WhatsApp',
  whatsappSublabel: 'Chat with our team',
  availability: 'Available for AI Training, Automation and Digital Development Projects',
  copyright: '© 2026 Coggnisphere. All rights reserved.',
  links: [
    { label: 'Privacy Policy', target: '#' },
    { label: 'Terms', target: '#' },
  ],
};

// Legacy exports for backward compatibility
export const CORE_SERVICES = {
  eyebrow: 'Our Expertise',
  headingLine1: 'What We Help',
  headingLine2: 'Your Business Do',
  subtext: 'Practical AI training, automation, and digital development designed around real business work.',
  desktopBtnText: 'View All Services',
  cards: [
    { id: '1', title: 'AI Workforce Training', shortLabel: 'Train employees', hoverLabel: 'View AI Training' }
  ]
};

export const AI_TRAINING_OUTCOMES = {
  eyebrow: 'Practical Outcomes',
  headingLine1: 'What Your Team',
  headingLine2: 'Will Learn',
  subtext: 'Training is designed for non-technical employees.',
  skillsList: [
    { id: '01', title: 'Writing emails', description: 'Draft emails fast.', toolGroup: 'ChatGPT' }
  ]
};

export const AI_ASSISTANT_CONTENT = {
  heading: 'Make Daily Work Easier with AI Assistants',
  description: 'We teach employees how to use AI assistants for daily work.',
  features: [] as any[]
};

export const AI_TOOLS_LIST = [
  { name: 'ChatGPT', category: 'Writing', useCase: 'Emails', badge: 'OpenAI' }
];

export const DEPARTMENT_TRAINING = {
  eyebrow: 'Training by Department',
  headingLine1: 'AI Skills for',
  headingLine2: 'Every Team',
  subtext: 'Each department learns practical AI use cases.',
  ctaText: 'Explore Training',
  cards: [
    { id: '1', department: 'Sales', skills: ['Follow-up emails'], imageUrl: '/departments/department-sales-india.webp', rotation: '-rotate-3', metrics: '3x Lead Conversion' }
  ]
};

export const PROCESS_CONTENT = {
  eyebrow: 'Our Working Process',
  headingLine1: 'Our Working',
  headingLine2: 'Process',
  subtitle: 'A clear, transparent journey.',
  steps: [
    { number: '01', title: 'Consultation', description: 'Understand your goals.' }
  ],
  heading: WHY_CHOOSE_US_CONTENT.heading,
  features: WHY_CHOOSE_US_CONTENT.features
};

export const STATS_CONTENT = [
  { number: '01', label: 'Non-Technical Training', sublabel: 'Built for business users' }
];
