// app/event/pitch/[action]/[seatId]/page.tsx
'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSeats } from '@/hooks/useSeats';

export default function SeatAction() {
  const router = useRouter();
  const params = useParams();
  const { updateSeatStatus, isConnected } = useSeats();
  
  const seatId = params.seatId as string;
  const action = params.action as 'occupy' | 'vacate';

  useEffect(() => {
    if (!isConnected) {
      return; // Wait for connection
    }

    const performAction = async () => {
      try {
        updateSeatStatus(seatId, action);
        
        // Wait a brief moment for the action to be processed
        //await new Promise(resolve => setTimeout(resolve, 500));
        
        // Redirect back to the main page
        router.push('/event/pitch');
        router.refresh();
      } catch (error) {
        console.error(`Error ${action}ing seat:`, error);
      }
    };

    performAction();
  }, [seatId, action, updateSeatStatus, router, isConnected]);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-white text-center">
        <div className="mb-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
        <p className="text-lg">
          {action === 'occupy' ? 'Claiming' : 'Releasing'} seat {seatId}...
        </p>
      </div>
    </div>
  );
}