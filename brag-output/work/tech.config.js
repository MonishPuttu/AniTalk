window.CFG = {
 "name": "AniTalk", "accent": "#C084FC", "accent2": "#4F1C51",
 "arch": {"cols": [
   [{"t":"Next.js App Router","s":"React · TypeScript"}],
   [{"t":"tRPC API","s":"type-safe procedures"},{"t":"Better Auth + Polar","s":"auth · subscriptions"}],
   [{"t":"Stream Video","s":"real-time calls"},{"t":"ElevenLabs","s":"voice agent per character"},{"t":"Drizzle ORM","s":"Neon serverless Postgres"}],
   [{"t":"Stream webhook","s":"call ended"},{"t":"Inngest job","s":"AI transcript summary"}]],
  "edges": [["Next.js App Router","tRPC API"],["Next.js App Router","Better Auth + Polar"],["tRPC API","Stream Video"],["tRPC API","ElevenLabs"],["tRPC API","Drizzle ORM"],["Stream Video","Stream webhook"],["Stream webhook","Inngest job"]]},
 "decisions": [
  {"t":"End-to-end type safety","b":"One TypeScript codebase with tRPC: the UI and API can't drift apart."},
  {"t":"Event-driven post-call work","b":"A webhook queues an Inngest job that summarises the call. Slow LLM work never blocks a request."},
  {"t":"Compose proven real-time infra","b":"Stream for calls, ElevenLabs voice agents per character, so effort goes into the experience, not audio plumbing."}],
 "stack": ["Next.js","TypeScript","tRPC","Drizzle ORM","Neon Postgres","Stream Video","ElevenLabs","Inngest","Better Auth","Polar"],
 "metrics": [],
 "skills": ["Voice AI","Real-time systems","Event-driven backends","Full-stack TypeScript"],
 "person": {"name":"Monish Puttu","role":"Software engineer · full-stack, AI & ML systems","links":["github.com/monishputtu","monishputtu.com"],"status":"Open to opportunities"}
};
