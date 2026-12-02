const fallbackUrl =
  process.env.VERCEL_ENV === "production"
    ? "https://furqankhan.dev"
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl).replace(
  /\/+$/,
  "",
);

export const absoluteUrl = (path = "/") => new URL(path, `${siteUrl}/`).toString();

export const siteName = "Furqan Khan | PortfolioOS";

export const siteDescription =
  "An interactive macOS and iPhone portfolio for Furqan Khan, founder of FKodeLabs, full-stack developer, and MCA graduate based in Dubai.";
