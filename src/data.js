export const profile = {
  name: 'Anmol Titoriya',
  role: '.NET Engineer',
  stack: ['.NET / C#', 'AWS', 'System Design', 'Angular', 'React'],
  title: '.NET Engineer | AWS | Angular / React | System Design',
  tagline:
    "I build .NET APIs and event-driven systems on AWS for healthcare, finance and logistics clients.",
  // Who this is, in one sentence: search engines and AI assistants quote it, and it tells this Anmol Titoriya from others.
  intro: 'Anmol Titoriya is a .NET engineer based in Dehradun, India, and the founder of ipAudiophile, a marketplace for music players and hi-fi gear.',
  about:
    "I'm a .NET engineer with 7 years of professional experience, 5 of them in software engineering, building REST APIs, event-driven integrations, and cloud services. Most of my production work runs on AWS: Lambda functions, API Gateway, SQS and SNS, S3, ECS and ECR, and RDS for SQL Server, provisioned with Terraform and CDK. I also build the Angular and React frontends, review code and mentor junior engineers. Outside work I did the full system design for ipAudiophile and ipAudioPlayer, and built their UIs with AI tools. Immediate joiner, open to Noida/NCR, Bengaluru, and remote roles.",
  focusAreas: [
    'REST APIs and event-driven integrations in .NET / C# on AWS',
    'Lambda functions with SQS, SNS and API Gateway; services on ECS and ECR',
    'System design: service boundaries, data models, sagas and outbox messaging',
    'SQL Server on Amazon RDS, infrastructure with Terraform and CDK',
    'Full-stack work with Angular and React',
    'Code reviews and mentoring junior engineers',
  ],
  location: 'India',
  availability: 'Immediate joiner · Open to Noida/NCR, Bengaluru, Remote',
  email: 'anmol.titoriya0147@gmail.com',
  phone: '+91 8449855966',
  // File name of the resume PDF placed in public/.
  resumeUrl: 'resume.pdf',
  social: {
    github: 'https://github.com/AnmolTitoriya',
    linkedin: 'https://www.linkedin.com/in/anmoltitoriya/',
  },
  // More profiles of the same person, for the structured data only (the ones ipaudiophile.in/about lists, and the community profile).
  sameAs: [
    'https://ipaudiophile.in/u/anmoltitoriya',
    'https://www.instagram.com/anmoltitoria',
    'https://x.com/anmoltitoria',
  ],
}

export const experience = [
  {
    company: 'Acelucid Technologies Private Limited',
    title: 'Software Engineer II (Apr 2024 – Present) · Software Engineer I (Nov 2021 – Mar 2024)',
    period: 'Nov 2021 – Present',
    year: '2021',
    now: true,
    headline: 'Became a software engineer: .NET and AWS. Promoted to Software Engineer II in April 2024.',
    stages: [
      ['Warehouse Management System', 'Nov 2021 – Apr 2023'],
      ['Healthcare Support System', 'Apr 2023 – Present'],
      ['AWS & Frontend Client Engagements', 'Alongside'],
    ],
    points: [
      'Healthcare Support System: designed REST APIs in .NET published through Amazon API Gateway with OAuth2/JWT and Cognito; built event-driven integrations on AWS Lambda functions with SQS and SNS (retry policies, dead-letter queues, correlation-ID logging)',
      'Packaged the .NET services as Docker images in ECR and ran them on ECS; set up CloudWatch dashboards and alarms; moved secrets into AWS Secrets Manager; integrated Identity Server authentication',
      'Built the Angular 18 frontend, refactored SQL Server stored procedures on Amazon RDS (SSMS), built ETL pipelines, and integrated Microsoft Copilot Studio for AI-assisted workflows',
      'AWS and frontend client work: private CloudFront + S3 file sharing with Origin Access Control, CDK library upgrade to Node 24 / SDK v3, Terraform-provisioned Lambda and S3, Amazon Connect IVR flows, Angular-to-React admin panel migration',
      'Earlier projects: ASP.NET MVC inventory system for a stone and monument manufacturer, and a logistics warehouse portal',
      'Reviewed code and mentored junior engineers on .NET best practices, unit testing, and clean architecture',
    ],
    tech: [
      '.NET 6/8/10',
      'C#',
      'AWS Lambda',
      'API Gateway',
      'SQS / SNS',
      'ECS / ECR',
      'RDS',
      'CloudWatch',
      'Angular 18',
      'React',
      'SQL Server',
      'Terraform',
      'CDK',
      'Copilot Studio',
    ],
  },
  {
    company: 'Eureka Outsourcing Solutions Private Limited',
    title: 'Customer Service Representative',
    period: 'Mar 2021 – Oct 2021',
    year: '2021',
    headline: 'Handled client requests for APIs and worked with the technical team to deliver them.',
    points: ['Managed client email communication for API requests, gathering requirements and coordinating with the technical team through to resolution'],
    tech: [],
  },
  {
    company: 'Cogent E-Services',
    title: 'Customer Support Associate',
    period: 'May 2019 – Mar 2021',
    year: '2019',
    headline: 'My first job: payment reconciliation and client communication.',
    points: [
      'Performed payment gateway reconciliation, matching transactions against internal records and resolving discrepancies',
      'Managed internal and client email communication, tracking requests and following up to closure',
    ],
    tech: [],
  },
]

export const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Dewan Institute of Management Studies',
    period: '2016 – 2019',
    year: '2019',
    note: 'Left in the final year',
    headline: 'Left my BCA in the final year and started working.',
  },
]

export const skillGroups = [
  {
    category: 'Backend',
    summary: 'What I use for most APIs and services.',
    items: ['C#', '.NET 6/8/10', 'ASP.NET Core Web API', 'REST', 'Microservices', 'Entity Framework', 'LINQ', 'Python'],
  },
  {
    category: 'AWS',
    summary: 'Lambda functions, messaging, containers and managed databases.',
    items: ['Lambda', 'API Gateway', 'SQS', 'SNS', 'S3', 'CloudFront (OAC)', 'ECS', 'ECR', 'RDS', 'Cognito', 'Secrets Manager', 'CloudWatch', 'Amazon Connect (IVR)'],
  },
  {
    category: 'System Design',
    summary: 'Service boundaries, data flow, and what happens when a step fails.',
    items: ['Modular Monolith', 'Microservices', 'Event-Driven Architecture', 'CQRS', 'Saga', 'Outbox / Inbox', 'Retry & DLQ', 'Idempotency', 'ADRs'],
  },
  {
    category: 'Frontend',
    summary: 'For the screens that sit on top of the backend.',
    items: ['Angular 18', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Zustand'],
  },
  {
    category: 'Mobile',
    summary: 'Native Android and cross-platform apps.',
    items: ['Kotlin', 'Jetpack Compose', 'Media3 ExoPlayer', 'React Native (Expo)'],
  },
  {
    category: 'Data',
    summary: 'Schemas, slow queries and data pipelines.',
    items: ['SQL Server', 'SSMS', 'Amazon RDS', 'PostgreSQL', 'Stored Procedures', 'NoSQL', 'ETL Pipelines'],
  },
  {
    category: 'DevOps & IaC',
    summary: 'Infrastructure as code and delivery.',
    items: ['Terraform', 'AWS CDK', 'Serverless Framework', 'Docker', 'CI/CD Pipelines', 'GitHub Actions', 'Git'],
  },
  {
    category: 'Security',
    summary: 'Sign-in, tokens and tracing.',
    items: ['OAuth2', 'JWT', 'OpenID Connect', 'Identity Server', 'OpenIddict', 'Structured Logging'],
  },
  {
    category: 'AI',
    summary: 'AI-assisted development and conversational workflows.',
    items: ['GitHub Copilot', 'Claude Code', 'Microsoft Copilot Studio'],
  },
]

export const projects = [
  {
    title: 'Healthcare Support System',
    description:
      'A healthcare platform on AWS with .NET REST APIs behind API Gateway, event-driven processing on Lambda functions with SQS and SNS, services on ECS, an Angular 18 frontend, and Copilot Studio conversational workflows.',
    role: 'Designed the APIs and integrations, monitoring, SQL Server optimisation on RDS, and Angular frontend; mentored junior engineers.',
    tags: ['.NET', 'AWS Lambda', 'API Gateway', 'SQS / SNS', 'ECS', 'RDS', 'Angular 18'],
    note: 'Confidential client project',
    repoUrl: '',
    liveUrl: '',
  },
  {
    title: 'AWS & Frontend Client Engagements',
    description:
      'Private CloudFront + S3 file sharing with Origin Access Control, Terraform-provisioned Lambda and S3, Amazon Connect IVR flows, a shared CDK library upgrade, and an Angular-to-React admin panel migration.',
    role: 'Built and maintained the infrastructure, and worked on the React migration.',
    tags: ['AWS Lambda', 'CloudFront', 'Terraform', 'CDK', 'Amazon Connect', 'React'],
    note: 'Confidential client projects',
    repoUrl: '',
    liveUrl: '',
  },
  {
    title: 'Logistics Warehouse Portal',
    description:
      'A warehouse management module covering inbound/outbound stock movement, shipment tracking, and operational dashboards, with an embedded Angular real-time tracking widget.',
    role: 'Built the MVC workflows, optimised SQL Server queries, and bridged the Angular component with MVC actions.',
    tags: ['ASP.NET MVC', 'jQuery AJAX', 'Angular', 'SQL Server'],
    note: 'Confidential client project',
    repoUrl: '',
    liveUrl: '',
  },
]

// The featured project: the owner's own product, live at ipaudiophile.in.
export const featured = {
  key: 'ipaudiophile',
  title: 'ipAudiophile',
  wordmark: ['ipAudio', 'phile'],
  status: 'Live at ipaudiophile.in',
  cta: 'Visit ipaudiophile.in',
  url: 'https://ipaudiophile.in',
  description:
    'A marketplace for music players of every brand, turntables, vinyl, DACs and headphones, bought and sold across India, with every listing checked by a person. It also runs a repair service, a community feed and playlists.',
  role: 'My own product. I did the full system design and run it in production on my own server; the website and app UIs were built with AI tools.',
  inside: [
    'A modular monolith in .NET 10, with an outbox and inbox for events between modules',
    'Its own sign-in server (OpenIddict) for the website and the mobile app',
    'Semantic search with a local model',
    'Live notifications over SSE, and push alerts to phones',
    'A server-rendered Next.js storefront with structured data for search engines and AI answers',
    'A home page whose player changes every 7 seconds between four real music players, each drawing its own Now Playing screen, with a random swap effect',
    'Self-hosted on one AWS Lightsail server: Docker Compose, Caddy, Cloudflare, nightly backups to S3',
  ],
  readouts: [
    ['Backend', '.NET 10 · PostgreSQL'],
    ['Web', 'Next.js 16 · React 19'],
    ['App', 'Expo (React Native)'],
    ['Hosting', 'Lightsail · Docker · Cloudflare'],
  ],
  tags: ['.NET 10', 'ASP.NET Core', 'PostgreSQL', 'Next.js 16', 'React 19', 'Expo', 'Docker', 'Caddy', 'Cloudflare', 'AWS'],
}

// The page's sections, in order: the now-playing bar steps through these as tracks.
export const tracks = [
  { id: 'home', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

// The second featured project: a personal tool, live on GitHub Pages with public code.
export const qrinator = {
  key: 'qrinator',
  title: 'QRinator',
  wordmark: ['QR', 'inator'],
  status: 'Live on GitHub Pages',
  cta: 'Try QRinator',
  url: 'https://anmoltitoriya.github.io/QRinator/',
  repoUrl: 'https://github.com/AnmolTitoriya/QRinator',
  description:
    'Makes QR codes that look like kraft-paper tags. You choose the pattern, corners, colours and a centre mark, then download the result.',
  role: 'A personal project I built on my own.',
  inside: [
    'Encodes in the browser, with no server',
    'QR encoding by QRGenerator, my own .NET module compiled to WebAssembly (Blazor), with the qrcode-generator library as a fallback',
    'Three patterns (classic, rounded, dots), two corner styles, and any ink and paper colours',
    'A centre mark from your own image or a set of quick icons; error correction goes up so the code still scans',
    'Downloads as a tag, as SVG, or as PNG or JPEG with a quality setting',
    'Every tag is stamped with the date and a serial number',
  ],
  readouts: [
    ['Frontend', 'HTML · CSS · JavaScript'],
    ['Encoder', '.NET · Blazor WebAssembly'],
    ['Exports', 'Tag · SVG · PNG · JPEG'],
    ['Hosting', 'GitHub Pages'],
  ],
  tags: ['JavaScript', 'HTML', 'CSS', 'C#', 'Blazor WebAssembly'],
}

// The third featured project: a native Android app on Google Play. Its code is private.
export const ipaudioplayer = {
  key: 'ipaudioplayer',
  title: 'ipAudioPlayer',
  wordmark: ['ipAudio', 'Player'],
  status: 'On Google Play',
  cta: 'Get it on Google Play',
  url: 'https://play.google.com/store/apps/details?id=com.ipaudio.player',
  description:
    'A native Android music player with a classic touch-wheel design: a wheel, a 3D Album Flow carousel, a split-screen menu and a Now Playing screen. It plays the music stored on the phone, works fully offline, and has no ads, accounts or tracking.',
  role: 'My own app. I designed the architecture and built the UI with AI tools.',
  inside: [
    'Every screen is drawn in Jetpack Compose; there are no XML layouts',
    'A touch wheel that turns finger movement into scroll steps, with haptics, click sounds and hold-to-seek',
    'Album Flow: every cover projected through a 3D camera, with reflections on a glossy floor',
    'Background playback on Media3 ExoPlayer with a media session: notification, lock screen and Bluetooth buttons',
    'A library built from MediaStore: albums, artists, genres, composers, playlists, audiobooks and podcasts',
    'Any colour for the device, wheel and buttons, textures and shadows, and a light or dark screen',
  ],
  readouts: [
    ['Language', 'Kotlin'],
    ['UI', 'Jetpack Compose'],
    ['Playback', 'Media3 ExoPlayer'],
    ['Runs on', 'Android 8.0 and newer'],
  ],
  tags: ['Kotlin', 'Jetpack Compose', 'Media3 ExoPlayer', 'MediaStore', 'Android'],
}
