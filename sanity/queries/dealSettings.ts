import { client } from "../lib/client";

const DEAL_COUNTDOWN_QUERY = '*[_id == "dealSettings"][0]{endDate}';

type DealCountdownSettings = {
  endDate?: string | null;
} | null;

export async function getDealCountdownEndDate() {
  const queryClient = client.withConfig({
    useCdn: false,
    stega: false,
  });

  const settings = await queryClient.fetch<DealCountdownSettings>(
    DEAL_COUNTDOWN_QUERY,
    {},
    {
      cache: "no-store",
      next: { revalidate: 0 },
    }
  );

  return settings?.endDate ?? null;
}
