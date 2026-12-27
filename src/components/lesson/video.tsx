import { Readable } from '@/components/ui/readable';
import { t } from '#words';

type Lesson = { recorded: string | null; transcript: string[]; keyPoints: string[] };

/** The recorded video once there is one, and always its words. */
export function Video({ video }: { video: Lesson }) {
  const v = t.video;
  return (
    <div className="grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="max-w-[66ch]">
        {video.recorded ? (
          <video controls className="w-full" src={video.recorded} />
        ) : (
          <p className="board flex aspect-video max-h-72 w-full items-center justify-center text-center text-lg">
            <span className="max-w-[34ch]">{v.placeholder}</span>
          </p>
        )}
        <h2 className="mt-8 text-2xl">{v.transcript}</h2>
        {video.transcript.map((line, i) => (
          <p key={line} className="mt-3">
            <Readable at={`video:${i}`} />
          </p>
        ))}
      </div>
      <div className="panel cut tone-yellow self-start">
        <h2 className="voice-3 text-3xl">{v.keyPoints}</h2>
        <ul className="mt-4 grid list-disc gap-3 pl-5">
          {video.keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
