'use client'

import { useAuth } from "@/hooks/AuthProvider";


export default function Home() {
  const {user, loading} = useAuth()

  return (
    <div>
      <h1>Done: {user?.name} {user?.email}, {user?.id}</h1>
    </div>
  );
}
