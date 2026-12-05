import { getChapter, getSeriesMetadata } from "@/lib/docs";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "Chapter from a series by Rajesh Jadhav";
export const size = ogSize;
export const contentType = "image/png";

type Props = { params: Promise<{ series: string; module: string; chapter: string }> };

export default async function Image({ params }: Props) {
  const { series: s, module: m, chapter: c } = await params;
  const chapter = getChapter(s, m, c);
  return ogCard(chapter?.metadata.title ?? "Series", `${getSeriesMetadata(s)?.title ?? "Series"} series`);
}
