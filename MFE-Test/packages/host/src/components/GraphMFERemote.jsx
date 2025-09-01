
import React, { Suspense, useEffect, useState } from 'react';

function loadRemoteEntry(url, scope) {
  return new Promise((resolve, reject) => {
    if (window[scope]) return resolve();
    const script = document.createElement('script');
    script.src = url;
    script.type = 'text/javascript';
    script.async = true;
    script.onload = () => {
      resolve();
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

const REMOTE_URL = 'http://localhost:5001/remoteEntry.js';
const REMOTE_SCOPE = 'application1';

export default function GraphMFERemote() {
  const [ready, setReady] = useState(false);
  const [RemoteGraph, setRemoteGraph] = useState(null);

  useEffect(() => {
    let cancelled = false;
    console.log('Loading remote entry:', REMOTE_URL, REMOTE_SCOPE);
    loadRemoteEntry(REMOTE_URL, REMOTE_SCOPE)
      .then(async () => {
        console.log('Remote entry loaded, accessing container:', window[REMOTE_SCOPE]);
        // Vite federation: just get the module from the remote container
        // @ts-ignore
        const container = window[REMOTE_SCOPE];
        if (!container) {
          console.error('Remote container not found on window');
          return;
        }
        // @ts-ignore
        const factory = await container.get('./GraphGenerator');
        if (!factory) {
          console.error('Remote factory for ./GraphGenerator not found');
          return;
        }
        const Module = factory();
        console.log('Remote module loaded:', Module);
        if (!cancelled) {
          setRemoteGraph(() => Module.default || Module);
          setReady(true);
        }
      })
      .catch((err) => {
        console.error('Error loading remote entry:', err);
        setReady(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready || !RemoteGraph) return <div>Loading graph...</div>;
  return <RemoteGraph />;
}
