export const PLAY_VISIBILITY = 0.4;
export const PAUSE_VISIBILITY = 0.05;

export function createVisibilityPlayback(video, onAutoplayBlocked) {
  let active = false;
  let wantsPlayback = false;
  let disposed = false;
  let attempt = 0;

  const play = async () => {
    if (disposed) return;
    active = true;
    wantsPlayback = true;
    const currentAttempt = ++attempt;
    onAutoplayBlocked(false);

    try {
      await video.play();
      // A pending play request must not restart audio after scrolling away.
      if (!wantsPlayback || disposed) video.pause();
    } catch (error) {
      if (disposed || currentAttempt !== attempt || !wantsPlayback) return;
      if (error.name === "NotAllowedError") onAutoplayBlocked(true);
    }
  };

  const cancelPendingPlayback = () => {
    wantsPlayback = false;
    attempt += 1;
  };

  const pause = () => {
    if (disposed) return;
    cancelPendingPlayback();
    video.pause();
    onAutoplayBlocked(false);
  };

  return {
    play,
    pause,
    cancelPendingPlayback,
    updateVisibility(ratio) {
      if (disposed) return;
      if (ratio <= PAUSE_VISIBILITY) {
        active = false;
        pause();
      } else if (ratio >= PLAY_VISIBILITY && !active) {
        // Keep playback unchanged between 5% and 40%, including manual pauses.
        void play();
      }
    },
    dispose() {
      disposed = true;
      cancelPendingPlayback();
      video.pause();
    },
  };
}
