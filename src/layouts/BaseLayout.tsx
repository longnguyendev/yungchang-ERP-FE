import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { useBoolean } from 'usehooks-ts';

import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';

export function BaseLayout() {
  const { value: sidebarOpen, setTrue: openSidebar, setFalse: closeSidebar } = useBoolean(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar
        open={sidebarOpen}
        onClose={closeSidebar}
      />

      <div className="flex flex-1 flex-col">
        <Header onOpenSidebar={openSidebar} />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
