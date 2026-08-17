export interface Startup {
  id: string
  name: string
  logo: string
  description: string
  website: string
  industry: string
  fundingStage: 'Seed' | 'Series A' | 'Series B' | 'Series C' | 'Late Stage'
  location: string
  employees: number
  about: string
  mission: string
  vision: string
  techStack: string[]
  servicesOffered: string[]
  servicesNeeded: string[]
  compatibilityScore: number
  reviews: number
  rating: number
}

export interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
  linkedin: string
}

export interface Service {
  id: string
  name: string
  provider: string
  providerLogo: string
  category: string
  description: string
  pricing: number
  rating: number
  reviews: number
  experience: string
  image: string
}

export interface CollaborationRequest {
  id: string
  fromStartup: string
  fromLogo: string
  type: 'partnership' | 'service' | 'investment'
  message: string
  date: string
}

export interface Message {
  id: string
  from: string
  avatar: string
  subject: string
  preview: string
  date: string
  unread: boolean
}

export const startups: Startup[] = [
  {
    id: '1',
    name: 'TechFlow AI',
    logo: '🤖',
    description: 'AI-powered workflow automation platform',
    website: 'techflow.ai',
    industry: 'Artificial Intelligence',
    fundingStage: 'Series A',
    location: 'San Francisco, CA',
    employees: 24,
    about:
      'TechFlow is building an AI-powered platform that automates complex business workflows for enterprises.',
    mission: 'To empower enterprises with intelligent automation',
    vision:
      'A world where AI handles repetitive tasks, freeing humans for creative work',
    techStack: ['Python', 'React', 'PostgreSQL', 'TensorFlow', 'AWS'],
    servicesOffered: ['AI Consulting', 'Custom ML Models', 'API Integration'],
    servicesNeeded: ['UI/UX Design', 'Sales & Marketing', 'Legal'],
    compatibilityScore: 92,
    reviews: 24,
    rating: 4.8,
  },
  {
    id: '2',
    name: 'CloudSync Pro',
    logo: '☁️',
    description: 'Enterprise cloud synchronization tool',
    website: 'cloudsync.pro',
    industry: 'Cloud Computing',
    fundingStage: 'Seed',
    location: 'Austin, TX',
    employees: 8,
    about:
      'CloudSync Pro simplifies multi-cloud data synchronization for enterprises managing distributed infrastructure.',
    mission: 'Simplify cloud complexity',
    vision:
      'Seamless integration across all cloud platforms',
    techStack: ['Go', 'Kubernetes', 'Vue.js', 'PostgreSQL'],
    servicesOffered: ['Cloud Integration', 'Consulting'],
    servicesNeeded: ['Product Marketing', 'Business Development', 'Finance'],
    compatibilityScore: 78,
    reviews: 12,
    rating: 4.6,
  },
  {
    id: '3',
    name: 'DataViz Studios',
    logo: '📊',
    description: 'Advanced data visualization platform',
    website: 'dataviz.studios',
    industry: 'Data Analytics',
    fundingStage: 'Series B',
    location: 'New York, NY',
    employees: 45,
    about:
      'DataViz Studios provides intuitive data visualization tools for business intelligence and analytics.',
    mission: 'Make data beautiful and understandable',
    vision: 'Every organization empowered by visual data insights',
    techStack: ['TypeScript', 'D3.js', 'React', 'Node.js', 'MongoDB'],
    servicesOffered: ['Data Visualization', 'Analytics Training', 'Dashboard Development'],
    servicesNeeded: ['Enterprise Sales', 'Customer Success', 'DevOps'],
    compatibilityScore: 85,
    reviews: 38,
    rating: 4.7,
  },
  {
    id: '4',
    name: 'SecureVault',
    logo: '🔐',
    description: 'Cybersecurity and data protection suite',
    website: 'securevault.io',
    industry: 'Cybersecurity',
    fundingStage: 'Series C',
    location: 'Boston, MA',
    employees: 67,
    about:
      'SecureVault provides comprehensive cybersecurity solutions for enterprises and SMBs.',
    mission: 'Protect data, empower trust',
    vision: 'A world where data breaches are impossible',
    techStack: ['C++', 'Python', 'React', 'AWS', 'PostgreSQL'],
    servicesOffered: ['Security Audits', 'Penetration Testing', 'Compliance Consulting'],
    servicesNeeded: ['Enterprise Partnerships', 'Government Relations'],
    compatibilityScore: 88,
    reviews: 56,
    rating: 4.9,
  },
]

export const services: Service[] = [
  {
    id: '1',
    name: 'Custom AI Model Development',
    provider: 'TechFlow AI',
    providerLogo: '🤖',
    category: 'AI',
    description:
      'Build production-ready machine learning models tailored to your business needs with our experienced AI engineers.',
    pricing: 15000,
    rating: 4.9,
    reviews: 23,
    experience: '5+ years',
    image: '🧠',
  },
  {
    id: '2',
    name: 'Web Development',
    provider: 'Code Masters Inc',
    providerLogo: '💻',
    category: 'Web Development',
    description:
      'Full-stack web development services using modern technologies and best practices.',
    pricing: 5000,
    rating: 4.7,
    reviews: 45,
    experience: '8+ years',
    image: '🌐',
  },
  {
    id: '3',
    name: 'Mobile App Development',
    provider: 'Mobile First Studios',
    providerLogo: '📱',
    category: 'Mobile Development',
    description:
      'Native iOS and Android app development with React Native for cross-platform solutions.',
    pricing: 8000,
    rating: 4.8,
    reviews: 32,
    experience: '6+ years',
    image: '📲',
  },
  {
    id: '4',
    name: 'UI/UX Design',
    provider: 'Design Collective',
    providerLogo: '🎨',
    category: 'UI/UX',
    description:
      'Beautiful, user-centered design that drives engagement and conversions for your digital products.',
    pricing: 3500,
    rating: 4.9,
    reviews: 67,
    experience: '7+ years',
    image: '🖌️',
  },
  {
    id: '5',
    name: 'Digital Marketing Strategy',
    provider: 'Growth Hackers Co',
    providerLogo: '📈',
    category: 'Marketing',
    description:
      'Data-driven marketing strategies to grow your startup and reach your target audience effectively.',
    pricing: 4000,
    rating: 4.6,
    reviews: 28,
    experience: '4+ years',
    image: '📊',
  },
  {
    id: '6',
    name: 'Cloud Infrastructure Setup',
    provider: 'CloudSync Pro',
    providerLogo: '☁️',
    category: 'Cloud',
    description:
      'Set up scalable, secure cloud infrastructure on AWS, GCP, or Azure with best practices.',
    pricing: 6000,
    rating: 4.8,
    reviews: 19,
    experience: '6+ years',
    image: '⚙️',
  },
]

export const collaborationRequests: CollaborationRequest[] = [
  {
    id: '1',
    fromStartup: 'DataViz Studios',
    fromLogo: '📊',
    type: 'partnership',
    message: 'We\'d love to explore a partnership to integrate our visualization tools with your platform.',
    date: '2 hours ago',
  },
  {
    id: '2',
    fromStartup: 'SecureVault',
    fromLogo: '🔐',
    type: 'service',
    message: 'Interested in using your data protection services for our enterprise clients.',
    date: '1 day ago',
  },
]

export const messages: Message[] = [
  {
    id: '1',
    from: 'Sarah Chen',
    avatar: '👩',
    subject: 'Partnership Discussion - AI Integration',
    preview: 'Hi! I wanted to discuss integrating your AI models with our platform...',
    date: '2 hours ago',
    unread: true,
  },
  {
    id: '2',
    from: 'Mike Johnson',
    avatar: '👨',
    subject: 'Re: Service Inquiry',
    preview: 'Thanks for getting back to me. The pricing looks good...',
    date: '5 hours ago',
    unread: false,
  },
  {
    id: '3',
    from: 'Emma Wilson',
    avatar: '👩‍💼',
    subject: 'Collaboration Opportunity',
    preview: 'Your startup would be a great fit for our ecosystem...',
    date: '1 day ago',
    unread: false,
  },
]

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'John Doe',
    role: 'CEO & Founder',
    avatar: '👨‍💼',
    linkedin: 'linkedin.com/in/johndoe',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'CTO',
    avatar: '👩‍💻',
    linkedin: 'linkedin.com/in/sarahchen',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    role: 'Product Manager',
    avatar: '👨‍💻',
    linkedin: 'linkedin.com/in/mikejohnson',
  },
  {
    id: '4',
    name: 'Emma Wilson',
    role: 'Lead Designer',
    avatar: '👩‍🎨',
    linkedin: 'linkedin.com/in/emmawilson',
  },
]

export const analyticsData = {
  views: 2456,
  profileClicks: 1234,
  connectionRequests: 89,
  messagesSent: 156,
  servicesBooked: 12,
  revenue: 45000,
}

export const chartData = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 200 },
  { name: 'Thu', value: 278 },
  { name: 'Fri', value: 190 },
  { name: 'Sat', value: 229 },
  { name: 'Sun', value: 200 },
]

export interface CommunityPost {
  id: string
  author: string
  avatar: string
  role: string
  company: string
  timestamp: string
  type: 'update' | 'funding' | 'hiring' | 'launch' | 'collaboration'
  title: string
  content: string
  image?: string
  likes: number
  comments: number
  shares: number
  liked?: boolean
}

export interface Comment {
  id: string
  author: string
  avatar: string
  role: string
  company: string
  content: string
  timestamp: string
  likes: number
}

export interface Conversation {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: string
  unread: boolean
}

export interface ChatMessage {
  id: string
  sender: string
  senderAvatar: string
  content: string
  timestamp: string
  isOwn: boolean
}

export interface Notification {
  id: string
  type: 'recommendation' | 'collaboration' | 'message' | 'profile_view' | 'marketplace' | 'system'
  title: string
  description: string
  timestamp: string
  read: boolean
  actionUrl?: string
  actor?: string
  actorAvatar?: string
}

export const communityPosts: CommunityPost[] = [
  {
    id: '1',
    author: 'John Doe',
    avatar: '👨‍💼',
    role: 'CEO & Founder',
    company: 'TechFlow AI',
    timestamp: '2 hours ago',
    type: 'funding',
    title: 'Excited to announce our Series A Round!',
    content: 'We&apos;re thrilled to share that TechFlow AI has raised $5M in Series A funding! This milestone represents the trust investors have in our vision to revolutionize workflow automation. A huge thanks to our team, advisors, and early customers for making this possible. We&apos;re now hiring for multiple positions. DM for details!',
    likes: 342,
    comments: 28,
    shares: 45,
    liked: false,
  },
  {
    id: '2',
    author: 'Sarah Chen',
    avatar: '👩‍💻',
    role: 'CTO',
    company: 'DataViz Studios',
    timestamp: '4 hours ago',
    type: 'launch',
    title: 'Launching our new real-time collaboration features!',
    content: 'We&apos;ve just launched real-time collaborative dashboards on DataViz Studios! Teams can now build and iterate on visualizations together, with live updates and instant sharing. Try it out and let us know what you think. Request early access here.',
    image: '📊',
    likes: 198,
    comments: 15,
    shares: 32,
    liked: false,
  },
  {
    id: '3',
    author: 'Mike Johnson',
    avatar: '👨‍💻',
    role: 'Hiring Manager',
    company: 'SecureVault',
    timestamp: '1 day ago',
    type: 'hiring',
    title: 'We&apos;re hiring! Senior Backend Engineers',
    content: 'SecureVault is looking for talented Senior Backend Engineers to join our growing team in Boston. We&apos;re working on cutting-edge cybersecurity solutions and need passionate engineers who care about security. Check out the full job description and apply through our careers page. #hiring #backenddeveloper #cybersecurity',
    likes: 156,
    comments: 22,
    shares: 18,
    liked: false,
  },
  {
    id: '4',
    author: 'Emma Wilson',
    avatar: '👩‍🎨',
    role: 'Lead Designer',
    company: 'CloudSync Pro',
    timestamp: '1 day ago',
    type: 'update',
    title: 'Design insights: Building for enterprise users',
    content: 'Just published a blog post on our learnings from designing for enterprise customers. Key takeaway: simplicity is key when dealing with complex infrastructure. Check it out on our blog!',
    likes: 89,
    comments: 12,
    shares: 24,
    liked: true,
  },
  {
    id: '5',
    author: 'Lisa Park',
    avatar: '👩',
    role: 'Business Development',
    company: 'GrowthLabs',
    timestamp: '2 days ago',
    type: 'collaboration',
    title: 'Looking for strategic partners in the AI space',
    content: 'We&apos;re exploring strategic partnerships with AI and ML companies to expand our ecosystem. If you&apos;re interested in collaborating or have suggestions, let&apos;s chat! Feel free to reach out.',
    likes: 67,
    comments: 8,
    shares: 12,
    liked: false,
  },
]

export const postComments: Comment[] = [
  {
    id: '1',
    author: 'Alex Kumar',
    avatar: '👨',
    role: 'Product Manager',
    company: 'TechFlow AI',
    content: 'Congratulations on the Series A! Your product is amazing.',
    timestamp: '1 hour ago',
    likes: 12,
  },
  {
    id: '2',
    author: 'Rachel Thompson',
    avatar: '👩',
    role: 'Founder',
    company: 'StartupXYZ',
    content: 'Would love to explore partnership opportunities. When are you free for a call?',
    timestamp: '30 mins ago',
    likes: 5,
  },
]

export const conversations: Conversation[] = [
  {
    id: '1',
    name: 'Sarah Chen - TechFlow AI',
    avatar: '👩‍💻',
    lastMessage: 'Great! Let&apos;s schedule a demo call next week.',
    timestamp: '2 hours ago',
    unread: true,
  },
  {
    id: '2',
    name: 'Mike Johnson - CloudSync Pro',
    avatar: '👨‍💻',
    lastMessage: 'Thanks for the proposal. I&apos;ll review and get back to you.',
    timestamp: '4 hours ago',
    unread: false,
  },
  {
    id: '3',
    name: 'Emma Wilson - SecureVault',
    avatar: '👩‍🎨',
    lastMessage: 'Perfect timing! We were looking for exactly this.',
    timestamp: '1 day ago',
    unread: false,
  },
  {
    id: '4',
    name: 'John Doe - DataViz Studios',
    avatar: '👨‍💼',
    lastMessage: 'Let me check with the team and follow up.',
    timestamp: '2 days ago',
    unread: false,
  },
]

export const chatMessages: ChatMessage[] = [
  {
    id: '1',
    sender: 'Sarah Chen',
    senderAvatar: '👩‍💻',
    content: 'Hi! I wanted to discuss integrating our AI models with your platform.',
    timestamp: '2 hours ago',
    isOwn: false,
  },
  {
    id: '2',
    sender: 'You',
    senderAvatar: '👤',
    content: 'That sounds great! I&apos;d love to learn more about your models. When are you available for a call?',
    timestamp: '1 hour 50 mins ago',
    isOwn: true,
  },
  {
    id: '3',
    sender: 'Sarah Chen',
    senderAvatar: '👩‍💻',
    content: 'How about tomorrow at 2 PM EST? I can send you a calendar invite.',
    timestamp: '1 hour 30 mins ago',
    isOwn: false,
  },
  {
    id: '4',
    sender: 'You',
    senderAvatar: '👤',
    content: 'Perfect! Looking forward to it.',
    timestamp: '1 hour 20 mins ago',
    isOwn: true,
  },
  {
    id: '5',
    sender: 'Sarah Chen',
    senderAvatar: '👩‍💻',
    content: 'Great! Let&apos;s schedule a demo call next week.',
    timestamp: '2 mins ago',
    isOwn: false,
  },
]

export const notifications: Notification[] = [
  {
    id: '1',
    type: 'recommendation',
    title: 'New AI Recommendation',
    description: 'DataViz Studios is recommended for partnership',
    timestamp: '30 mins ago',
    read: false,
    actor: 'DataViz Studios',
    actorAvatar: '📊',
  },
  {
    id: '2',
    type: 'collaboration',
    title: 'New Collaboration Request',
    description: 'SecureVault wants to collaborate on security features',
    timestamp: '2 hours ago',
    read: false,
    actor: 'SecureVault',
    actorAvatar: '🔐',
  },
  {
    id: '3',
    type: 'message',
    title: 'New Message from Sarah Chen',
    description: 'Sarah sent you a message about partnership opportunities',
    timestamp: '3 hours ago',
    read: false,
    actor: 'Sarah Chen',
    actorAvatar: '👩‍💻',
  },
  {
    id: '4',
    type: 'profile_view',
    title: 'Your profile was viewed 12 times',
    description: 'Growing interest from potential partners',
    timestamp: '5 hours ago',
    read: true,
  },
  {
    id: '5',
    type: 'marketplace',
    title: 'New inquiry for your AI service',
    description: 'Someone is interested in your AI Model Development service',
    timestamp: '1 day ago',
    read: true,
    actor: 'Growth Labs',
    actorAvatar: '📈',
  },
  {
    id: '6',
    type: 'system',
    title: 'Account security alert',
    description: 'Your account was accessed from a new location',
    timestamp: '2 days ago',
    read: true,
  },
]
