import Image from "next/image";
import type { Screenshot } from "@/lib/types/resume";

export default function ScreenshotGrid({
  screenshots,
  eager = false,
}: {
  screenshots: Screenshot[];
  eager?: boolean;
}) {
  if (screenshots.length === 0) return null;

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {screenshots.map((shot) => (
        <li key={shot.src} className="flex flex-col gap-2">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-gray-100 bg-gray-100 dark:border-gray-800 dark:bg-gray-800">
            <Image
              src={shot.src}
              // 캡션이 대체 텍스트와 같으면 스크린 리더가 같은 문장을 두 번 읽으므로 이미지는 빈 alt로 둔다.
              alt={shot.caption === shot.alt ? "" : shot.alt}
              fill
              loading={eager ? "eager" : "lazy"}
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 384px"
            />
          </div>
          {shot.caption ? (
            <p className="text-sm text-gray-700 dark:text-gray-400">{shot.caption}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
