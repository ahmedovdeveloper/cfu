import React from 'react';

const VideoModal = ({ videoId, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded-lg w-full max-w-3xl relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-red-500 text-xl font-bold"
        >
          ×
        </button>
        <div className="aspect-w-16 aspect-h-9">
          <iframe
            className="w-full h-96"
            src={`https://www.youtube.com/embed/${videoId}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
