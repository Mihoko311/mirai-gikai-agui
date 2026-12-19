// このfork版自身の公開リポジトリ（AGPL-3.0）。Vercel環境変数 NEXT_PUBLIC_SOURCE_REPO_URL でも上書き可能。
export const SOURCE_REPO_URL =
  process.env.NEXT_PUBLIC_SOURCE_REPO_URL ??
  "https://github.com/Mihoko311/mirai-gikai-higashimatsushima";
export const REPORT_ISSUES_URL = `${SOURCE_REPO_URL}/issues`;
export const UPSTREAM_REPO_URL = "https://github.com/team-mirai/mirai-gikai";
export const SITE_TITLE = "みらい議会＠東松島市";
// トップ画像はAI生成画像に差し替える。差し替え時は hero-higashimatsushima.webp を置き換え、
// HERO_IS_AI_GENERATED を true にすること（キャプションが「AIが生成した画像です」になる）。
// 現在は仮置きの抽象画像であり、実在の写真ではない。
export const HERO_IMAGE_PATH = "/images/hero-higashimatsushima.webp";
export const HERO_IS_AI_GENERATED = true;
export const HERO_IMAGE_ALT =
  "松島湾に浮かぶ松の島々と海岸のまちを望む東松島らしい風景のイラスト";
export const LAST_UPDATED = "2026-12-19";
export const NEXT_UPDATE = "2026-12-26";
