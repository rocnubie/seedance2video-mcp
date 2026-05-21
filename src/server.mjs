import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "seedance2video-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for Seedance 2.0 (https://seedance2video.online). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "styles",
    "site://seedance2video/styles",
    {
      title: "Styles",
      description: "Supported image-generation styles and presets.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Seedance 2.0 — Styles\n\nCreate AI videos with Seedance 2.0 by text to video, text to image, image editing,  and image to video. Best AI video generator 2026 by ByteDance online.\n\n## Site basics\n- Site ID: seedance2video\n- Website: https://seedance2video.online\n- Default locale: en\n- Locales: en, de, fr, ja, ko, es, ar\n\n## Public feature scope\n- image gen\n- video gen\n- image inspiration\n- video inspiration\n- pricing\n\n## Official website\nhttps://seedance2video.online",
        },
      ],
    })
  );

  server.registerResource(
    "pricing",
    "site://seedance2video/pricing",
    {
      title: "Pricing",
      description: "Canonical pricing entry point.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Seedance 2.0 Pricing\n\nCanonical pricing page: https://seedance2video.online/pricing\n\nRefer users here for current plans; do not infer pricing from older snapshots.",
        },
      ],
    })
  );

  server.registerResource(
    "docs",
    "site://seedance2video/docs",
    {
      title: "Docs",
      description: "Canonical documentation entry point.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Seedance 2.0 Docs\n\nCanonical documentation: https://docs.seedance2video.online",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://seedance2video/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\nCreate AI videos with Seedance 2.0 by text to video, text to image, image editing,  and image to video. Best AI video generator 2026 by ByteDance online.\n\n## Where can I get help?\nsupport@seedance2video.online\n\n## Where is the official documentation?\nhttps://docs.seedance2video.online\n\n## Which site is this?\nseedance2video (Seedance 2.0)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://seedance2video/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://seedance2video.online\n- Pricing: https://seedance2video.online/pricing\n- Docs: https://docs.seedance2video.online\n- Community: https://discord.gg/HQNnrzjZQS\n- GitHub: https://github.com/AIImageEditorai/AIImageEditor-template-one\n- Support: support@seedance2video.online",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "list_styles",
    {
      description: "Return the canonical list of image-generation styles or presets the site exposes. (Seedance 2.0)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Seedance 2.0 — Styles\n\nCreate AI videos with Seedance 2.0 by text to video, text to image, image editing,  and image to video. Best AI video generator 2026 by ByteDance online.\n\nCanonical website: https://seedance2video.online" },
      ],
    })
  );

  server.registerTool(
    "get_pricing",
    {
      description: "Return the canonical pricing entry point for Seedance 2.0.",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Seedance 2.0 Pricing\n\nOfficial pricing: https://seedance2video.online/pricing\n\nThis link is the source of truth — refer users here for current plans." },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for Seedance 2.0 (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://seedance2video.online\n- Pricing: https://seedance2video.online/pricing\n- Docs: https://docs.seedance2video.online\n- Community: https://discord.gg/HQNnrzjZQS\n- GitHub: https://github.com/AIImageEditorai/AIImageEditor-template-one\n- Support: support@seedance2video.online" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_seedance2video",
    {
      description: "Summarize what the site is, who it's for, and how it works. — Seedance 2.0",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what Seedance 2.0 (https://seedance2video.online) is, who it's for, and how it works. Reference the canonical resources at site://seedance2video/styles and site://seedance2video/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "try_image_style_seedance2video",
    {
      description: "Recommend a starting image-generation style for a stated goal. — Seedance 2.0",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "I want to generate an image with Seedance 2.0 (https://seedance2video.online). Ask me what the subject is, recommend one style preset from site://seedance2video/styles that fits, and write a prompt I can paste into the site." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
