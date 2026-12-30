"use client";

import "./Huddle.css";

import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, MoreHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const PICTURE_FOUR =
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%20width%3D%2296%22%20height%3D%2296%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22rgb%28207%2C207%2C209%29%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2261%22%20text-anchor%3D%22middle%22%20font-family%3D%22Inter%2C%20Helvetica%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2240%22%20font-weight%3D%22500%22%20fill%3D%22%23fff%22%3EI%3C%2Ftext%3E%3C%2Fsvg%3E";
const PICTURE_ONE =
  "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2096%2096%22%20width%3D%2296%22%20height%3D%2296%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22rgb%28184%2C184%2C186%29%22%2F%3E%3Ctext%20x%3D%2248%22%20y%3D%2261%22%20text-anchor%3D%22middle%22%20font-family%3D%22Inter%2C%20Helvetica%2C%20Arial%2C%20sans-serif%22%20font-size%3D%2240%22%20font-weight%3D%22500%22%20fill%3D%22%23fff%22%3ET%3C%2Ftext%3E%3C%2Fsvg%3E";

const ROOM = [
  { name: "Ines", face: PICTURE_FOUR },
  { name: "Tom", face: PICTURE_ONE },
];
const YOU = { name: "You", face: "" };
const ME = ROOM.length;

export function Huddle() {
  const [joined, setJoined] = useState(false);
  const [talking, setTalking] = useState(0);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const people = joined ? [...ROOM, YOU] : ROOM;

  useEffect(() => {
    if (!joined) {
      setTalking(0);
      setMuted(false);
      return;
    }
    const id = window.setInterval(() => {
      setTalking((t) => {
        let n = (t + 1 + Math.floor(Math.random() * 2)) % (ME + 1);
        if (mutedRef.current && n === ME) n = 0;
        return n;
      });
    }, 1700);
    return () => window.clearInterval(id);
  }, [joined]);

  useEffect(() => {
    if (muted && talking === ME) setTalking(0);
  }, [muted, talking]);

  return (
    <div className="hdl" data-live={joined || undefined} style={{ width: 300 }}>
      <div className="hdl-head">
        <span className="hdl-title">Huddle</span>
      </div>
      <div className="hdl-room">
        <AnimatePresence initial={false} mode="popLayout">
          {people.map((p, i) => (
            <motion.div
              key={p.name}
              layout
              layoutDependency={joined}
              className="hdl-person"
              data-talking={talking === i || undefined}
              data-muted={(p === YOU && muted) || undefined}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.16 } }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
            >
              <span className="hdl-orb">
                {p.face ? (
                  <img src={p.face} alt="" width={52} height={52} draggable={false} />
                ) : (
                  <span
                    style={{
                      background:
                        "radial-gradient(circle at 30% 28%, #ffbe98 0%, #f97316 58%, #fb7185 100%)",
                    }}
                  />
                )}
                <span className="hdl-wave" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </span>
              <span className="hdl-name">{p.name}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="hdl-keys">
        {joined && (
          <button
            type="button"
            className="hdl-go hdl-mute"
            data-muted={muted || undefined}
            aria-pressed={muted}
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={() => setMuted(!muted)}
          >
            <span key={muted ? "u" : "m"}>
              {muted ? <MicOff size={17} aria-hidden="true" /> : <Mic size={17} aria-hidden="true" />}
            </span>
          </button>
        )}
        {joined && (
          <button
            type="button"
            className="hdl-go hdl-more"
            aria-label="More options"
            onClick={() => void 0}
          >
            <span>
              <MoreHorizontal size={18} aria-hidden="true" />
            </span>
          </button>
        )}
        <button
          type="button"
          className="hdl-go"
          data-in={joined || undefined}
          onClick={() => setJoined(!joined)}
        >
          <span key={joined ? "l" : "j"}>{joined ? "Leave" : "Join huddle"}</span>
        </button>
      </div>
    </div>
  );
}

export default Huddle;
