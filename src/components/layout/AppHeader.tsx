import { useLocation, useNavigate } from 'react-router-dom'

import Logo from '@/assets/icons/logo.svg?react'
import SearchIcon from '@/assets/icons/search.svg?react'
import { routePaths } from '@/router/paths'

export function AppHeader() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <header className="bg-main relative mb-6 flex h-14 items-center justify-center text-white">
      <button
        type="button"
        onClick={() => navigate(routePaths.myPage)}
        aria-current={pathname === routePaths.myPage ? 'page' : undefined}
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
  )
}
