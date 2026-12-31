export const business = {
  name: "EamWor Squad",
  shortName: "EAMWOR",
  descriptor: "Good ideas. Distinct perspectives. AI directed with care.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "shaurya.eamwor2026@gmail.com",
  youtubeUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@Solve-It-With-SaaS",
  context:
    "EamWor Squad is developing ideas for useful websites and apps with people who bring different strengths. One idea is a personalized learning app for Maths and Science that helps learners understand concepts and solve problems through guided, adaptive study, making quality support more accessible alongside or instead of relying only on tuition. Another direction is a set of products that make money knowledge and psychology easier to understand and apply. The team welcomes people who understand business and money, AI workflows, project management, and system design. The role of a collaborator is to explain needs, manage and direct work, and use AI to help with execution while people review important decisions. These are ideas in development, not products currently available. Communicate politely and invite people to email EamWor or join its YouTube channel once those links are configured. Do not claim a launched product, verified learning outcomes, investment advice, or promised results.",
};

export const tracks = [
  { id: "01", title: "Personalized Maths + Science", detail: "Explore an AI supported study app that adapts explanations and practice to each learner, helping them understand concepts and solve problems at their own pace.", tags: ["Education", "Personalized learning", "AI study support"] },
  { id: "02", title: "Money, business + psychology", detail: "Explore accessible websites and apps that help people build practical understanding of money, business, and the psychology behind everyday decisions.", tags: ["Money knowledge", "Psychology", "Business"] },
  { id: "03", title: "A team with complementary strengths", detail: "Bring together people who understand business and money, AI workflows, project management, and system design to shape ideas into thoughtful products.", tags: ["AI workflows", "Project management", "System design"] },
];
