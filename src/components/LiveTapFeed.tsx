import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import socket from '../socket';
import { formatDate } from '../lib/utils';
import { X, Bell } from 'lucide-react';

export default function LiveTapFeed() {
  const [taps, setTaps] = useState<any[]>([]);

  useEffect(() => {
    socket.on('tap_event', (tap) => {
      setTaps((prev) => [tap, ...prev].slice(0, 5));
      setTimeout(() => {
        setTaps((prev) => prev.filter((t) => t !== tap));
      }, 5000);
    });

    return () => {
      socket.off('tap_event');
    };
  }, []);

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {taps.map((tap, index) => (
          <motion.div
            key={tap.timestamp + index}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="w-80 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-2xl pointer-events-auto"
          >
            <div className="flex items-start gap-3">
              <img
                src={tap.student.photo_url || `https://i.pravatar.cc/150?u=${tap.student.id}`}
                alt={tap.student.name}
                className="w-12 h-12 rounded-full border-2 border-blue-500"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1">
                <h4 className="text-white font-medium text-sm">{tap.student.name}</h4>
                <p className="text-white/60 text-xs font-mono">{tap.student.id}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-[10px] rounded uppercase font-bold">
                    {tap.reader.type}
                  </span>
                  <span className="text-white/80 text-xs">{tap.result}</span>
                </div>
              </div>
              <button 
                onClick={() => setTaps(prev => prev.filter(t => t !== tap))}
                className="text-white/40 hover:text-white"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
