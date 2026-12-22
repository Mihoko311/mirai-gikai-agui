import { REPORT_ISSUES_URL, SOURCE_REPO_URL, UPSTREAM_REPO_URL } from "./site";

// 外部リンクは自サイトのリポジトリと公式資料・fork元のみ。本家のフォーム・寄附・FAQへは向けない。
export const EXTERNAL_LINKS = {
  SOURCE_REPO: SOURCE_REPO_URL,
  REPORT: REPORT_ISSUES_URL,
  UPSTREAM_REPO: UPSTREAM_REPO_URL,
  TSUSHIMA_COUNCIL:
    "https://www.city.tsushima.lg.jp/shigikai/gikaidayori/r8gikaidayori.files/R080501gikaidayori.pdf",
} as const;
