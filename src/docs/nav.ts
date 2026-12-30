// The documentation's table of contents: the sidebar, the previous/next links and the
// "Step 2 of 6" line all come from this list. A page that is not listed here still builds,
// but nothing links to it.

export interface DocPage {
  href: string;
  title: string;
}

export interface DocGroup {
  title: string;
  /** The pages are done in order, so they are numbered. */
  steps?: boolean;
  pages: DocPage[];
}

export const groups: DocGroup[] = [
  {
    title: "Start here",
    pages: [
      { href: "/docs/", title: "Overview" },
      { href: "/docs/demo/", title: "Try it with demo data" },
      { href: "/docs/without-a-server/", title: "Try the app without a server" },
    ],
  },
  {
    title: "Set it up",
    steps: true,
    pages: [
      { href: "/docs/install/", title: "Install the server" },
      { href: "/docs/reach/", title: "Make it reachable" },
      { href: "/docs/account/", title: "Create your account" },
      { href: "/docs/iphone/", title: "Connect your iPhone" },
      { href: "/docs/assistant/", title: "Connect your assistant" },
      { href: "/docs/first-plan/", title: "Your first plan" },
    ],
  },
  {
    title: "Use it",
    pages: [{ href: "/docs/import/", title: "Import workouts" }],
  },
  {
    title: "Keep it running",
    pages: [
      { href: "/docs/household/", title: "Add other people" },
      { href: "/docs/backups/", title: "Backups and restore" },
      { href: "/docs/upgrading/", title: "Upgrading" },
      { href: "/docs/troubleshooting/", title: "Troubleshooting" },
    ],
  },
  {
    title: "Build on it",
    pages: [
      { href: "/docs/build/", title: "Build your own app" },
      { href: "/docs/reference/api/", title: "API" },
    ],
  },
  {
    title: "Under the hood",
    pages: [
      { href: "/docs/reference/architecture/", title: "How it fits together" },
      { href: "/docs/reference/configuration/", title: "Configuration" },
      { href: "/docs/reference/network/", title: "Network setups" },
      { href: "/docs/reference/assistants/", title: "Assistants by hand" },
      { href: "/docs/reference/tokens/", title: "Accounts and tokens" },
      { href: "/docs/reference/security/", title: "Security" },
    ],
  },
];

export const pages: DocPage[] = groups.flatMap((group) => group.pages);

/** Where a page sits: its group, its neighbours, and its number when the group is a sequence. */
export function locate(path: string) {
  const index = pages.findIndex((page) => page.href === path);
  const group = groups.find((g) => g.pages.some((page) => page.href === path));
  const position = group ? group.pages.findIndex((page) => page.href === path) : -1;
  return {
    group,
    step: group?.steps ? { number: position + 1, of: group.pages.length } : undefined,
    previous: index > 0 ? pages[index - 1] : undefined,
    next: index >= 0 && index < pages.length - 1 ? pages[index + 1] : undefined,
  };
}
