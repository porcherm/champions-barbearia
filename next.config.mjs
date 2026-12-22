const repo = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const staticExport = process.env.GITHUB_PAGES === "true";

export default {
  devIndicators: false,
  images: { unoptimized: true },
  ...(staticExport ? { output: "export", basePath: repo, trailingSlash: true } : {}),
};
