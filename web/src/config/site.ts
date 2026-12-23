// このfork版自身の公開リポジトリ（AGPL-3.0）。Vercel環境変数 NEXT_PUBLIC_SOURCE_REPO_URL でも上書き可能。
export const SOURCE_REPO_URL =
  process.env.NEXT_PUBLIC_SOURCE_REPO_URL ??
  "https://github.com/Mihoko311/mirai-gikai-owariasahi";
export const REPORT_ISSUES_URL = `${SOURCE_REPO_URL}/issues`;
export const UPSTREAM_REPO_URL = "https://github.com/team-mirai/mirai-gikai";
export const SITE_TITLE = "みらい議会＠尾張旭市";
// トップ画像はAI生成画像（キャプション「AIが生成した画像です」）。実在の写真ではない。
export const HERO_IMAGE_PATH = "/images/hero-owariasahi.webp";
export const HERO_IS_AI_GENERATED = true;
export const HERO_IMAGE_ALT =
  "乙川と尾張旭城、桜を望む尾張旭市らしい風景のイラスト";
export const LAST_UPDATED = "2026-12-23";
export const NEXT_UPDATE = "2026-12-30";
