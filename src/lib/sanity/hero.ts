// lib/sanity/hero.ts

import { client } from "@/sanity/client";
import { HERO_QUERY } from "./queries";

export async function getHero() {
  return client.fetch(HERO_QUERY);
}
