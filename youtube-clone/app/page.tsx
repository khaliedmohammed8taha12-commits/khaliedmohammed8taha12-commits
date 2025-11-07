import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import VideoCard from '@/components/VideoCard';
import { videos } from '@/data/videos';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Sidebar />
      
      <main className="mr-64 mt-16 p-8">
        <div className="max-w-[1800px] mx-auto">
          {/* Category Filters */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2" dir="rtl">
            <button className="px-4 py-2 bg-black text-white rounded-lg whitespace-nowrap hover:bg-gray-800 transition">
              الكل
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg whitespace-nowrap hover:bg-gray-300 transition">
              البرمجة
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg whitespace-nowrap hover:bg-gray-300 transition">
              التصميم
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg whitespace-nowrap hover:bg-gray-300 transition">
              التقنية
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg whitespace-nowrap hover:bg-gray-300 transition">
              الذكاء الاصطناعي
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg whitespace-nowrap hover:bg-gray-300 transition">
              تطوير الويب
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg whitespace-nowrap hover:bg-gray-300 transition">
              تطبيقات الموبايل
            </button>
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
