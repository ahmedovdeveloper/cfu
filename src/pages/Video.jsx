import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "AIzaSyBb6rJQqFxa_d5TuDhfx3C9Kdfgt00GNv4";
const CHANNEL_ID = "UC4e4DjZN1r7gOdR1l77b6Eg"; // Cricket Federation of Uzbekistan

const Video = () => {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await axios.get(
          `https://www.googleapis.com/youtube/v3/search`,
          {
            params: {
              key: API_KEY,
              channelId: CHANNEL_ID,
              part: "snippet",
              order: "date",
              maxResults: 10,
              type: "video",
            },
          }
        );
        setVideos(response.data.items);
      } catch (error) {
        console.error("Ошибка при получении видео: ", error);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">YouTube Videos</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {videos.map((video) => (
          <div
            key={video.id.videoId}
            className="bg-white shadow rounded p-2 cursor-pointer hover:scale-105 transition"
            onClick={() => setSelectedVideo(video.id.videoId)}
          >
            <img
              src={video.snippet.thumbnails.medium.url}
              alt={video.snippet.title}
              className="rounded"
            />
            <h2 className="text-sm mt-2">{video.snippet.title}</h2>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="bg-white rounded shadow-lg p-4 relative w-[90%] md:w-[700px]">
            <button
              className="absolute top-2 right-2 text-black text-2xl"
              onClick={() => setSelectedVideo(null)}
            >
              &times;
            </button>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                className="w-full h-[400px]"
                src={`https://www.youtube.com/embed/${selectedVideo}`}
                frameBorder="0"
                allowFullScreen
                title="YouTube video player"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Video;
