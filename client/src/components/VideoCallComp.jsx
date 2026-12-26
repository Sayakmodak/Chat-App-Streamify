import { VideoIcon } from 'lucide-react';
import React from 'react'

const VideoCallComp = ({ handleVideoCall }) => {
  return (
    <div className="p-3 flex items-center justify-end max-w-7xl mx-auto w-full absolute top-2 right-20">
      <button
        className="btn btn-success btn-sm text-white"
        onClick={handleVideoCall}
      >
        <VideoIcon className="size-6" />
      </button>
    </div>
  );
};

export default VideoCallComp
