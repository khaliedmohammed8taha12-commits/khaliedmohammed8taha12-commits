import Header from '@/components/Header';
import VideoCard from '@/components/VideoCard';
import { videos } from '@/data/videos';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const video = videos.find((v) => v.id === id);
  
  if (!video) {
    notFound();
  }

  const relatedVideos = videos.filter((v) => v.id !== video.id).slice(0, 8);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="mt-16 p-6">
        <div className="max-w-[1800px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Video Section */}
            <div className="lg:col-span-2">
              {/* Video Player */}
              <div className="relative aspect-video bg-black rounded-xl overflow-hidden mb-4">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition shadow-2xl">
                    <svg className="w-10 h-10 text-white mr-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Video Title */}
              <h1 className="text-2xl font-bold mb-4 text-right" dir="rtl">
                {video.title}
              </h1>

              {/* Video Stats and Actions */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
                    <span className="font-semibold">مشاركة</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
                    <span className="font-semibold">حفظ</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </button>
                  <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                    </svg>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
                    <span className="font-semibold">125K</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
                    <span className="font-semibold">2.5K</span>
                    <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Channel Info */}
              <div className="flex items-start justify-between mb-6">
                <button className="px-6 py-2 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition">
                  اشتراك
                </button>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <h3 className="font-semibold text-lg">{video.channel}</h3>
                    <p className="text-sm text-gray-600">1.2M مشترك</p>
                  </div>
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={video.channelAvatar}
                      alt={video.channel}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-gray-100 rounded-xl p-4" dir="rtl">
                <div className="flex items-center gap-4 text-sm font-semibold mb-2">
                  <span>{video.views} مشاهدة</span>
                  <span>{video.timestamp}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {video.description}
                </p>
              </div>

              {/* Comments Section */}
              <div className="mt-8" dir="rtl">
                <h3 className="text-xl font-bold mb-6">التعليقات (1,234)</h3>
                
                <div className="flex gap-4 mb-8">
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="أضف تعليقاً..."
                      className="w-full border-b-2 border-gray-300 pb-2 outline-none focus:border-black transition"
                    />
                  </div>
                  <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                    م
                  </div>
                </div>

                {/* Sample Comments */}
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm text-gray-600">منذ يوم واحد</span>
                          <span className="font-semibold">مستخدم {i}</span>
                        </div>
                        <p className="text-gray-700 mb-2">
                          شرح رائع ومفيد جداً! شكراً على المجهود الكبير في إعداد هذا المحتوى القيم.
                        </p>
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1 text-sm hover:text-blue-600">
                            <span>245</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                            </svg>
                          </button>
                          <button className="text-sm hover:text-blue-600">رد</button>
                        </div>
                      </div>
                      <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-semibold">
                        {i}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Related Videos Sidebar */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-bold mb-4 text-right" dir="rtl">
                فيديوهات ذات صلة
              </h3>
              <div className="space-y-4">
                {relatedVideos.map((relatedVideo) => (
                  <VideoCard key={relatedVideo.id} video={relatedVideo} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
