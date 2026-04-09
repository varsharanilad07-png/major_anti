import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import api from '../api/axios';

const VideoCall = ({ user }) => {
  const { roomID } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);

  // PLACEHOLDERS - User needs to provide actual credentials from ZegoCloud console
  const appID = 123456789; // Placeholder
  const serverSecret = "your_server_secret_placeholder"; // Placeholder

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const initMeeting = async () => {
      // For development, we use generateKitTokenForTest. 
      // In production, this token should be generated on the backend.
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        roomID,
        user.id.toString(),
        user.name || "User"
      );

      const zp = ZegoUIKitPrebuilt.create(kitToken);

      zp.joinRoom({
        container: containerRef.current,
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
        showScreenSharingButton: true,
        showPreJoinView: false,
        onLeaveRoom: () => {
          navigate(user.role === 'patient' ? '/patient' : '/doctor');
        },
      });
    };

    initMeeting();

    return () => {
      // Cleanup logic if needed
    };
  }, [roomID, user, navigate]);

  return (
    <div className="w-screen h-screen bg-slate-900 flex flex-col">
      <div className="p-4 bg-slate-800 text-white flex justify-between items-center shadow-lg">
        <div className="flex items-center space-x-4">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
          <h2 className="font-bold">Consultation Room: {roomID}</h2>
        </div>
        <button 
          onClick={() => navigate(user.role === 'patient' ? '/patient/appointments' : '/doctor')}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 rounded-lg text-sm font-bold transition-colors"
        >
          Exit Room
        </button>
      </div>
      <div 
        ref={containerRef} 
        className="flex-1 w-full"
      />
    </div>
  );
};

export default VideoCall;
