import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function sendPageViewIfReady(path, id) {
  if (!window.gtag) return false;
  try {
    window.gtag('event', 'page_view', { page_path: path, send_to: id });
    return true;
  } catch (e) {
    return false;
  }
}

export default function TrackPageViews() {
  const location = useLocation();

  useEffect(() => {
    const id = process.env.REACT_APP_GA_MEASUREMENT_ID;
    if (!id) return;

    const path = location.pathname + location.search;

    // Try immediately, then retry for a short period while gtag loads
    if (sendPageViewIfReady(path, id)) return;

    let attempts = 0;
    const maxAttempts = 10; // retry ~5 seconds
    const timer = setInterval(() => {
      attempts += 1;
      if (sendPageViewIfReady(path, id) || attempts >= maxAttempts) {
        clearInterval(timer);
      }
    }, 500);

    return () => clearInterval(timer);
  }, [location]);

  return null;
}
