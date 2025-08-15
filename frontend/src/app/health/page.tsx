'use client';

import { useEffect, useState } from 'react';

export default function HealthCheck() {
  const [status, setStatus] = useState('checking...');

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`);
        const data = await res.json();
        setStatus(`Status: ${data.status}, Database: ${data.database_connection}`);
      } catch (error) {
        setStatus('Error connecting to the backend.');
      }
    };

    fetchStatus();
  }, []);

  return (
    <div>
      <h1>Health Check</h1>
      <p>{status}</p>
    </div>
  );
}