import fs from "fs/promises";
import path from "path";
import { cacheByTag, revalidateTag } from "@/lib/cache";
import { z } from "zod";

export const HomeSchema = z.object({
  hero_title: z.string().default("Gợi ý nổi bật hôm nay"),
  hero_subtitle: z.string().optional(),
  featured_slugs: z.array(z.string()).default([]),
});
export type HomeConfig = z.infer<typeof HomeSchema>;

const HOME_PATH = path.join(process.cwd(), "data", "home.json");

async function readRaw(): Promise<HomeConfig> {
  const raw = await fs.readFile(HOME_PATH, "utf8");
  return HomeSchema.parse(JSON.parse(raw));
}
const readCached = cacheByTag(["home-db"], ["home"], readRaw);

export async function readHome(): Promise<HomeConfig> { return readCached(); }
export async function writeHome(cfg: HomeConfig) { await fs.writeFile(HOME_PATH, JSON.stringify(cfg, null, 2), "utf8"); revalidateTag("home"); }
