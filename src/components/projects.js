const uniPoolSkillTracks = [
  { label: 'Mobile', skills: ['TypeScript', 'React Native', 'Expo'] },
  { label: 'Web', skills: ['React', 'Next.js', 'Tailwind CSS'] },
  { label: 'Backend', skills: ['Go', 'Go Fiber', 'GORM', 'PostgreSQL', 'SQL'] },
  { label: 'Auth', skills: ['Go Fiber', 'Firebase Auth'] },
];

export const projects = [
  {
    id: 'rmfpl-production',
    title: 'RMFPL Production',
    category: 'Production management',
    description: 'Digitized 90% of production record-keeping with a touch-friendly React interface and capacity warnings. Built authenticated Express.js APIs backed by Prisma and PostgreSQL, with role-based access and audit logs.',
    overview: 'Digitized 90% of production record-keeping with a touch-friendly workflow and capacity warnings.',
    contributions: [
      'Built a single-screen workflow for choosing a company and SKU, recording quantities and damage, and seeing capacity warnings.',
      'Implemented role-based access and audit logs that record what changed, who changed it, and when.',
      'Added date-filtered reports that teams can download as Excel or PDF files.',
    ],
    skills: ['React', 'Express.js', 'Prisma', 'PostgreSQL'],
    url: 'https://github.com/eshita241/rmfpl_prod',
    linkLabel: 'GitHub',
  },
  {
    id: 'windows-chat-server',
    title: 'Windows TCP Chat Server',
    category: 'Systems programming',
    description: 'Built a single-client IPv4 chat server in C++ with Winsock 2. Added diagnostics for Winsock initialization, socket creation, and failures when binding or listening.',
    overview: 'Built a single-client TCP chat server in C++ with diagnostics for socket startup, binding, and listening.',
    contributions: [
      'Used Winsock 2 to initialize networking, create the server socket, bind it, and listen for a client.',
      'Added diagnostics that distinguish Winsock startup errors from socket creation, binding, and listening failures.',
    ],
    skills: ['C++', 'Winsock 2', 'TCP/IP'],
    url: 'https://github.com/eshita241/chatApplication',
    linkLabel: 'GitHub',
  },
  {
    id: 'unipool',
    title: 'UniPool',
    category: 'Campus ridesharing',
    description: 'Built ride creation and booking services in Go Fiber and integrated authentication for 600+ active users. Refined the React Native app’s ride-sharing flows based on commuter needs.',
    overview: 'Built ride creation and booking for a campus ridesharing app with 600+ active users.',
    contributions: [
      'Built the Go Fiber services for creating rides and booking seats.',
      'Integrated authentication for 600+ active users.',
      'Refined the React Native ride-sharing flows around commuter needs.',
    ],
    skills: [...new Set(uniPoolSkillTracks.flatMap(({ skills }) => skills))],
    skillTracks: uniPoolSkillTracks,
    teamProject: true,
    url: 'https://play.google.com/store/apps/details?id=com.carpoolitapp&hl=en_IN',
    linkLabel: 'Google Play',
  },
];
