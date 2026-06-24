import { MemWal } from "@mysten-incubation/memwal";

const MEMWAL_CONFIG = {
  key: process.env.MEMWAL_PRIVATE_KEY!,
  accountId: process.env.MEMWAL_ACCOUNT_ID!,
  serverUrl: process.env.MEMWAL_SERVER_URL!,
};

export function createMemwal(fanTag: string) {
  return MemWal.create({
    ...MEMWAL_CONFIG,
    namespace: `fandna-${fanTag.toLowerCase().replace(/\s+/g, "-")}`,
  });
}

export async function rememberPrediction(fanTag: string, content: string) {
  const memwal = createMemwal(fanTag);
  const job = await memwal.remember(content);
  await memwal.waitForRememberJob(job.job_id);
  return job;
}

export async function recallMemories(fanTag: string, query: string, limit = 20) {
  const memwal = createMemwal(fanTag);
  const result = await memwal.recall(query);
  return (result.results ?? []).slice(0, limit).map((r: { text: string }) => r.text);
}

export async function rememberOpinion(fanTag: string, content: string) {
  const memwal = createMemwal(fanTag);
  const job = await memwal.remember(content);
  await memwal.waitForRememberJob(job.job_id);
  return job;
}
