import { Suspense } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { UserMenu } from "@/components/layout/UserMenu";

function UserMenuSkeleton() {
  return <div className="h-20 animate-pulse rounded-md bg-gray-100" />;
}

function PageSkeleton() {
  return <div className="h-40 animate-pulse rounded-md bg-gray-100" />;
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 md:flex-row">
      <Suspense fallback={<div className="w-full border-b border-gray-200 bg-white p-4 md:min-h-screen md:w-60 md:border-b-0 md:border-r" />}>
        <Sidebar
          footer={
            <Suspense fallback={<UserMenuSkeleton />}>
              <UserMenu />
            </Suspense>
          }
        />
      </Suspense>
      <main className="flex-1 p-6">
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </main>
    </div>
  );
}