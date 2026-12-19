import type { ReactNode } from 'react'

export default function RootTemplate({ children }: { children: ReactNode }) {
  return <div className='ea-page-transition flex min-h-full flex-1 flex-col'>{children}</div>
}
