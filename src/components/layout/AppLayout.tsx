import {
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import CreateButton from '@/assets/icons/create-button.svg?react'
import Logo from '@/assets/icons/logo.svg?react'
import SearchIcon from '@/assets/icons/search.svg?react'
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
      <header className="bg-main relative mb-6 flex h-14 items-center justify-center text-white">
        <button
          type="button"
          onClick={() => navigate(routePaths.myPage)}
          aria-current={
            pathname === routePaths.myPage
              ? 'page'
              : undefined
          }
          className="caption1-semibold absolute left-5 flex h-9 items-center text-white"
          aria-label="마이페이지"
        >
          MY
        </button>

        <Logo
          className="h-9 cursor-pointer text-white"
          onClick={() => navigate(routePaths.home)}
        />

        <button
          type="button"
          onClick={() => navigate(routePaths.search)}
          className="hover:text-gray2 absolute right-5 flex h-9 w-9 items-center justify-center"
          aria-label="레시피 검색"
          title="레시피 검색"
        >
          <SearchIcon className="h-5 w-5" />
        </button>
      </header>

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
