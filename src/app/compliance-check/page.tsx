'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function ComplianceCheckPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/regulations');
  }, [router]);

  return (
    <div className="container mx-auto p-4 md:p-8 flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <h1 className="text-2xl font-bold text-center">Redirecting...</h1>
        <p className="text-muted-foreground mt-2">
            The Compliance Check feature has been moved. Redirecting you to the Regulations Repository.
        </p>
    </div>
  );
}
