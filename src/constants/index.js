export const myProjects = [
  {
    id: 1,
    title: "Smart Counseling System",
    description:
      "A smart career guidance platform that analyzes user profiles to provide personalized career paths and recommends emerging industry trends to ensure subject proficiency.",
    subDescription: [
      "Developed a dynamic recommendation engine using [Gemini] to analyze user skills and suggest tailored career paths.",
      "Integrated [GeminiAPI and Inngest ] to fetch and display real-time industry trends, keeping learning resources current.",
      "Designed an interactive dashboard with [Next.js , TailwindCSS, ShadeCN] to visualize skill gaps and subject proficiency progress.",
      "Implemented secure user profile management and historical data tracking using [Postgres - NeonDB].",
],
    href: "https://smart-counseling-system.vercel.app/",
    logo: "",
    image: "assets/projects/career-counseling.jpg",
    tags: [
      {
        id: 1,
        name: "Next.js",
        path: "/assets/logos/nextjs.svg",
      },
      {
        id: 2,
        name: "GeminiAPI",
        path: "/assets/logos/gemini.svg",
      },
      {
        id: 3,
        name: "Shade CN",
        path: "/assets/logos/shadecn.svg",
      },
      {
        id: 4,
        name: "TailwindCSS",
        path: "/assets/logos/tailwindcss.svg",
      },
    ],
  },
  {
    id: 2,
    title: "Medibot",
    description:
      "A RAG-based AI healthcare assistant that retrieves verified medical context to provide accurate, safe answers while adhering to strict disclaimer protocols.",
    subDescription: [
      "Utilized a Retrieval-Augmented Generation (RAG) framework to query a curated knowledge base, ensuring context-specific and accurate medical responses.",
      "Implemented strict guardrails and clear disclaimers, prioritizing user safety and adherence to responsible AI practices.",
      "Managed conversation flow to process user intent and leverage provided context, delivering specific, comprehensive health advice.",
      "Developed a modern, responsive interface (as seen in Vercel deployment) for seamless interaction and optimal user experience.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/medical-chatbot.jpeg",
    tags: [
      {
        id: 1,
        name: "Hugging Face",
        path: "/assets/logos/hugging-face.svg",
      },
      {
        id: 2,
        name: "Streamlit",
        path: "/assets/logos/Streamlit.svg",
      },
      {
        id: 3,
        name: "FAISS",
        path: "/assets/logos/meta.svg",
      },
      {
        id: 4,
        name: "LLMs",
        path: "/assets/logos/LLM.svg",
      },
    ],
  },
  {
    id: 3,
    title: "CDN (Content Delivery Network)",
    description:
      "Simulated CDN using hash-based caching logic.",
    subDescription: [
      "Built a web interface with HTML and CSS to visualize real-time caching and queue logic.",
      "Implemented hash-based retrieval in C++ and JS to optimize data access speeds.",
      "Modeled server network latency using matrices for realistic data fetching simulation.",
      "Integrated a dynamic queue system to process requests and update cache status.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/cdn.jpg",
    tags: [
      {
        id: 1,
        name: "HTML5",
        path: "/assets/logos/html.svg",
      },
      {
        id: 2,
        name: "CSS3",
        path: "/assets/logos/css.svg",
      },
      {
        id: 3,
        name: "JavaScript",
        path: "/assets/logos/javascript.svg",
      },
      
    ],
  },
];

export const mySocials = [
 
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/hitansh-pawar-09a9a9287/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Github",
    href: "https://github.com/Hitansh911",
    icon: "/assets/socials/github.svg",
  },
];

export const experiences = [
  {
    title: "Higher Secondary Education (Class XII)",
    job: "CBSE Board",
    date: "2022 - 2023",
    contents: [
      "Completed Senior Secondary education with a focus on Physics, Chemistry, and Mathematics.",
      "Developed a strong foundation in logical reasoning and analytical problem-solving through intensive academic coursework.",
      "Initiated first steps into programming, laying the groundwork for a B.Tech in Computer Science.",
      "Successfully cleared national-level entrance examinations to secure admission into a premier engineering program.",
    ],
  },
  {
    title: "B.Tech in Computer Science",
    job: "MIT Art Design & Technology",
    date: "2023 - Present",
    contents: [
      "Currently maintaining a high academic standing with a GPA of 9.22.",
      "Gaining deep technical expertise in Data Structures, Networking, and Advanced Java Programming.",
      "Actively participating in innovation forums like the Smart India Hackathon.",
      "Mastering a diverse tech stack including C, C++, Python, and Java.",
    ],
  },
  {
    title: "System Design Developer",
    job: "Content Delivery Network (CDN) Project",
    date: "2024",
    contents: [
      "Engineered a simulated CDN to optimize content delivery using advanced DSA concepts.",
      "Developed a content caching system featuring a latency matrix for realistic server simulation.",
      "Implemented hash-based caching and queue-based request handling to drastically reduce retrieval times.",
      "Built a functional frontend using HTML, CSS, and JavaScript to visualize network performance.",
    ],
  },
  {
    title: "AI & LLM Developer",
    job: "AI Health Care (MediBot)",
    date: "2024 - 2025",
    contents: [
      "Architected a medical AI chatbot (MediBot) utilizing Retrieval-Augmented Generation (RAG).",
      "Integrated Mistral LLM with FAISS and Langchain for high-performance vector search.",
      "Created a specialized vector embedding pipeline to process and query medical PDF documents.",
      "Deployed a real-time medical Q&A interface using Streamlit for seamless user.",
    ],
  },
];
export const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://robohash.org/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://robohash.org/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://robohash.org/john",
  },
  {
    name: "Alice",
    username: "@alice",
    body: "This is hands down the best thing I've experienced. Highly recommend!",
    img: "https://robohash.org/alice",
  },
  {
    name: "Bob",
    username: "@bob",
    body: "Incredible work! The attention to detail is phenomenal.",
    img: "https://robohash.org/bob",
  },
  {
    name: "Charlie",
    username: "@charlie",
    body: "This exceeded all my expectations. Absolutely stunning!",
    img: "https://robohash.org/charlie",
  },
  {
    name: "Dave",
    username: "@dave",
    body: "Simply breathtaking. The best decision I've made in a while.",
    img: "https://robohash.org/dave",
  },
  {
    name: "Eve",
    username: "@eve",
    body: "So glad I found this. It has changed the game for me.",
    img: "https://robohash.org/eve",
  },
];
