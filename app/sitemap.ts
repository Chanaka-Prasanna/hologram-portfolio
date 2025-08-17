export default async function sitemap() {
  return [
    { url: "https://example.com/", lastModified: new Date() },
    { url: "https://example.com/#projects", lastModified: new Date() },
    { url: "https://example.com/#about", lastModified: new Date() },
    { url: "https://example.com/#contact", lastModified: new Date() },
  ];
}
