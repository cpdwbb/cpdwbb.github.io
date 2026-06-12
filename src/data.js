import jobAgentCover from "./assets/job-agent/job-agent-cover.png";
import jobAgentVideo from "./assets/job-agent/job-agent-demo.mp4";
import { siteConfig } from "./config";
import resumeEn from "./resume_en.json";
import resumeZh from "./resume_zh.json";

const mediaMap = {
  jobAgentCover,
  jobAgentVideo,
};

const resumes = {
  zh: resumeZh,
  en: resumeEn,
};

function hydrateProjectItems(items) {
  return items.map((item) => ({
    ...item,
    media: item.media
      ? {
          ...item.media,
          poster: item.media.posterKey ? mediaMap[item.media.posterKey] : undefined,
          src: item.media.srcKey ? mediaMap[item.media.srcKey] : undefined,
        }
      : undefined,
  }));
}

export function getResumeData(language) {
  const resume = resumes[language] ?? resumes.zh;

  return {
    ...resume,
    projects: {
      ...resume.projects,
      items: hydrateProjectItems(resume.projects.items)
    }
  };
}

export function getSiteConfig(language) {
  return (
    siteConfig[language] ?? {
      ...siteConfig.zh,
      pages: {
        ...siteConfig.zh.pages
      }
    }
  );
}

export const defaultLanguage = "zh";
