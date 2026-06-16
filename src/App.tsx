import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { PrivateRoute } from "@/components/PrivateRoute";
import { AuthLayout, BaseLayout } from "@/layouts";

const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"));
const LoginPage = lazy(() => import("@/pages/auth/LoginPage"));
const EmployeeListPage = lazy(
  () => import("@/features/employee/components/EmployeeListPage"),
);
const UserAccountListPage = lazy(
  () => import("@/features/user-account/components/UserAccountListPage"),
);
const EmployeeGroupListPage = lazy(
  () => import("@/features/employee-group/components/EmployeeGroupListPage"),
);
const BrandListPage = lazy(
  () => import("@/features/brand/components/BrandListPage"),
);
const ProductTypeListPage = lazy(
  () => import("@/features/product-type/components/ProductTypeListPage"),
);
const ProductSpecListPage = lazy(
  () => import("@/features/product-spec/components/ProductSpecListPage"),
);
const ProductVariantListPage = lazy(
  () => import("@/features/product-variant/components/ProductVariantListPage"),
);
const ThietKePage = lazy(() => import("@/pages/departments/ThietKePage"));
const MauPage = lazy(() => import("@/pages/departments/MauPage"));
const NghiepVuPage = lazy(() => import("@/pages/departments/NghiepVuPage"));
const DonHangPage = lazy(() => import("@/pages/departments/DonHangPage"));
const SinhQuanPage = lazy(() => import("@/pages/departments/SinhQuanPage"));
const KeToanPage = lazy(() => import("@/pages/departments/KeToanPage"));
const NotFound = lazy(() => import("@/pages/notFound/NotFound"));

function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="flex h-screen items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        }
      >
        <Routes>
          {/* Protected routes */}
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<BaseLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="admin">
                <Route path="employee" element={<EmployeeListPage />} />
                <Route path="user-account" element={<UserAccountListPage />} />
                <Route path="employee-group" element={<EmployeeGroupListPage />} />
                <Route path="brand" element={<BrandListPage />} />
                <Route path="product-type" element={<ProductTypeListPage />} />
              </Route>
              <Route path="departments">
                <Route path="thiet-ke">
                  <Route index element={<ThietKePage />} />
                  <Route path="product-spec" element={<ProductSpecListPage />} />
                </Route>
                <Route path="mau">
                  <Route index element={<MauPage />} />
                  <Route path="product-variant" element={<ProductVariantListPage />} />
                </Route>
                <Route path="nghiep-vu" element={<NghiepVuPage />} />
                <Route path="don-hang" element={<DonHangPage />} />
                <Route path="sinh-quan" element={<SinhQuanPage />} />
                <Route path="ke-toan" element={<KeToanPage />} />
              </Route>
            </Route>
            <Route path="404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Route>

          {/* Auth routes */}
          <Route path="/auth" element={<AuthLayout />}>
            <Route path="login" element={<LoginPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
