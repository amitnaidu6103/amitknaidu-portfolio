const CONTAINER =
  'mx-auto w-[min(calc(100%-32px),1440px)] sm:w-[min(calc(100%-48px),1440px)] lg:w-[min(calc(100%-80px),1440px)]'

export default function ProjectsLoading() {
  return (
    <div className='min-h-screen bg-[#f6f4f0] font-ea-sans text-[#171412]'>
      <header className={`${CONTAINER} flex items-center justify-between border-b border-[#171412]/15 py-5`}>
        <span className='font-ea-display text-2xl font-black tracking-[-0.045em] text-[#ff4829] uppercase sm:text-3xl'>
          Naidu
        </span>
        <div className='h-8 w-28 animate-pulse rounded-full bg-[#efe9df]' />
      </header>

      <main className={`${CONTAINER} py-14 lg:py-20`}>
        <div className='mb-10 border-b border-[#171412]/15 pb-8'>
          <div className='h-3 w-32 animate-pulse rounded bg-[#efe9df]' />
          <div className='mt-4 h-12 w-72 max-w-full animate-pulse rounded bg-[#efe9df]' />
        </div>

        <div className='mb-10 flex gap-2.5'>
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className='h-9 w-28 animate-pulse rounded-full bg-[#efe9df]' />
          ))}
        </div>

        <div className='grid gap-6 md:grid-cols-2'>
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className='rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6 sm:p-8'
            >
              <div className='aspect-[16/9] w-full animate-pulse rounded-[8px] bg-[#efe9df]' />
              <div className='mt-5 h-3 w-24 animate-pulse rounded bg-[#efe9df]' />
              <div className='mt-3 h-7 w-3/4 animate-pulse rounded bg-[#efe9df]' />
              <div className='mt-3 h-4 w-full animate-pulse rounded bg-[#efe9df]' />
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
