import type { Locale, PageKind } from "../lib/routes.js";

type Metadata = { title: string; description: string; heading: string };

export const metadata: Record<Locale, Record<PageKind, Metadata>> = {
  en: {
    home: {
      title: "NKSkills | Workflows for Codex and Claude Code",
      description:
        "Choose an AI skill for yourself or your team. Browse example briefs, deliverables, and setup for Codex and Claude Code.",
      heading: "Workflows for Codex and Claude Code",
    },
    catalog: {
      title: "Skill catalog | NKSkills",
      description:
        "Explore NKSkills Solution Skills and pinned public Upstream Skills, including sources, versions, licenses, and release status.",
      heading: "The skills behind the workflow.",
    },
    solution: {
      title: "Codebase onboarding | NKSkills Solution Skill 1.1.0",
      description:
        "Explore the released codebase-onboarding workflow, its locked components, prerequisites, evidence gates, and current verification limits.",
      heading: "Understand an unfamiliar codebase with evidence.",
    },
    "codex-guide": {
      title: "Install and use NKSkills in Codex | NKSkills guide",
      description:
        "Build and install NKSkills Solution Skills from GitHub source, then use onboarding, review-required content audits or the presentation candidate in Codex.",
      heading: "Install and use NKSkills in Codex.",
    },
    "claude-guide": {
      title: "Install and use NKSkills in Claude Code | NKSkills guide",
      description:
        "Build and install NKSkills Solution Skills from GitHub source, then use onboarding, review-required content audits or the presentation candidate in Claude Code.",
      heading: "Install and use NKSkills in Claude Code.",
    },
  },
  vi: {
    home: {
      title: "NKSkills | Quy trình cho Codex và Claude Code",
      description:
        "Chọn AI Skill cho cá nhân hoặc đội ngũ. Xem yêu cầu mẫu, đầu ra và cách cài từng workflow cho Codex hoặc Claude Code.",
      heading: "Chọn skill theo việc bạn cần làm.",
    },
    catalog: {
      title: "Danh mục skill | NKSkills",
      description:
        "Khám phá Solution Skills và Upstream Skills đã khóa phiên bản của NKSkills, cùng nguồn, phiên bản, giấy phép và trạng thái phát hành.",
      heading: "Những skill đứng sau workflow.",
    },
    solution: {
      title: "Codebase onboarding có dẫn chứng | NKSkills 1.1.0",
      description:
        "Tìm hiểu workflow codebase-onboarding, các thành phần được khóa phiên bản, điều kiện chạy, kiểm tra dẫn chứng và giới hạn xác minh hiện tại.",
      heading: "Hiểu codebase lạ bằng dẫn chứng kiểm tra được.",
    },
    "codex-guide": {
      title: "Cài và dùng NKSkills trong Codex | Hướng dẫn NKSkills",
      description:
        "Build và cài NKSkills từ mã nguồn GitHub, rồi dùng onboarding, content audit có review bắt buộc hoặc ứng viên presentation trong Codex.",
      heading: "Cài và dùng NKSkills trong Codex.",
    },
    "claude-guide": {
      title: "Cài và dùng NKSkills trong Claude Code | Hướng dẫn NKSkills",
      description:
        "Build và cài NKSkills từ mã nguồn GitHub, rồi dùng onboarding, content audit có review bắt buộc hoặc ứng viên presentation trong Claude Code.",
      heading: "Cài và dùng NKSkills trong Claude Code.",
    },
  },
};
