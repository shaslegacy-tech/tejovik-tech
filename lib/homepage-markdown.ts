import { agentBusinessProfile, agentExpertise, agentKeyPages } from "@/lib/agent-data";

export const homepageMarkdown = `# ${agentBusinessProfile.name}

${agentBusinessProfile.description}

Website: ${agentBusinessProfile.url}
Service areas: ${agentBusinessProfile.serviceAreas.join(", ")}
Email: ${agentBusinessProfile.email}
Phone: ${agentBusinessProfile.telephone}

## Areas of expertise
${agentExpertise.map((item) => `- ${item}`).join("\n")}

## Key pages
${agentKeyPages.map((page) => `- [${page.name}](${page.url}): ${page.description}`).join("\n")}
`;
