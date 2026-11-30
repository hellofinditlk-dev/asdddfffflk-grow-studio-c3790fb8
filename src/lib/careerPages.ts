import { careerArticles } from "@/data/careerArticles";

/**
 * Career pages are the vacancies list, every vacancy detail page and the
 * career-guidance articles. The floating WhatsApp and Call buttons are hidden
 * there so applicants go through the application form instead of sending CVs
 * by chat or phone.
 */
const CAREER_PREFIXES = ["/careers"];

const CAREER_ARTICLE_PATHS = careerArticles.map((article) => `/blog/${article.slug}`);

export const isCareerPage = (pathname: string): boolean => {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (CAREER_PREFIXES.some((prefix) => clean === prefix || clean.startsWith(`${prefix}/`))) {
    return true;
  }
  return CAREER_ARTICLE_PATHS.includes(clean);
};
