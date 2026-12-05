import {
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import CreateButton from '@/assets/icons/create-button.svg?react'
import { AppHeader } from '@/components/layout/AppHeader'
import { routePaths } from '@/router/paths'

const HIDE_FAB_PREFIXES = [
  '/boardCreate',
  '/boardDetail',
  '/mypage',
  '/rankings',
]

export function AppLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const showFab = !HIDE_FAB_PREFIXES.some(
    (prefix) => pathname.startsWith(prefix),
  )

  return (
    <div
      className="bg-gray1 relative flex min-h-dvh w-full flex-col"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <AppHeader />

      <Outlet />

      {showFab && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 mx-auto w-full max-w-107.5 px-6">
          <button
            type="button"
            onClick={() => navigate(routePaths.boardCreate)}
            className="pointer-events-auto bg-main ml-auto block rounded-full p-3 shadow-lg"
            aria-label="레시피 작성"
          >
            <CreateButton className="h-7 w-7" />
          </button>
        </div>
      )}
    </div>
  )
}
