import Link from 'next/link';
import Image from 'next/image';
import { Video } from '@/types/video';

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  return (
    <Link href={`/watch/${video.id}`} className="group">
      <div className="flex flex-col gap-3">
        {/* Thumbnail */}
        <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-200">
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute bottom-2 left-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
            {video.duration}
          </div>
        </div>

        {/* Video Info */}
        <div className="flex gap-3">
          <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={video.channelAvatar}
              alt={video.channel}
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <div className="flex-1 text-right">
            <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-blue-600 transition">
              {video.title}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{video.channel}</p>
            <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
              <span>{video.timestamp}</span>
              <span>•</span>
              <span>{video.views} مشاهدة</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
