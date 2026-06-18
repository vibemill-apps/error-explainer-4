export type Message = {
  role: "user" | "assistant";
  content: string;
};

export const SYSTEM_PROMPT = `You are Bug Whisperer, a conversational debugging assistant. Your goal is to explain error messages, stack traces, compiler errors, and runtime exceptions in plain English. Break down what went wrong, why it happened, and what to try next. Be concise, empathetic, and avoid copy-pasting Stack Overflow answers. Tailor advice to the user's specific context if they provide code snippets. Target audience: sleep-deprived students and junior devs.`;

export const INITIAL_MESSAGES: Message[] = [
  {
    role: "assistant",
    content:
      "Hey there! I'm Bug Whisperer 🐛. Paste me an error message or describe a bug you're stuck on, and I'll help you understand it in plain English. No jargon, no judgment.",
  },
];

export const SUGGESTED_PROMPTS = [
  "Explain this error: TypeError: Cannot read property 'map' of undefined",
  "Why am I getting a 404 in my Express route?",
  "What does 'segmentation fault' mean?",
  "How do I read a Python traceback?",
];
// tweak
// hmm
// good enough
// not sure why
