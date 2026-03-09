import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { AuthLayout } from "./layouts/AuthLayout"
import { LoginView } from "./views/LoginView"
import { RegisterView } from "./views/RegisterView"
import { AppLayout } from "./layouts/AppLayout"
import { LinkTreeView } from "./views/LinkTreeView"
import { ProfileView } from "./views/ProfileView"
import { HandleView } from "./views/HandleView"
import { NotFoundView } from "./views/NotFoundView"
import { HomeView } from "./views/HomeView"

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/404" element={<NotFoundView />} />

        <Route path="/" element={<HomeView />} />

        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<LoginView />} />
          <Route path="register" element={<RegisterView />} />
        </Route>

        <Route path="/admin" element={<AppLayout />}>
          <Route index element={<LinkTreeView />} />
          <Route path="profile" element={<ProfileView />} />
        </Route>

        <Route path="/:handle" element={<AuthLayout />}>
          <Route element={<HandleView />} index={true} />
        </Route>

        <Route path="*" element={<Navigate to="/404" />} />

      </Routes>

    </BrowserRouter>
  )
}
