import { SubmitButton } from '@/components/submit-button'
import { Input } from '@/components/ui/input'
import { formGroupStyles, pageTitleStyles, pageWrapperStyles } from '@/styles/common'
import { redirect } from 'next/navigation'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { XIcon } from 'lucide-react'
import Link from 'next/link'

export default async function BrowsePage({ searchParams }: { searchParams: { search?: string; page?: string } }) {
  const search = searchParams.search

  return (
    <>
      <PageHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
          <div className="flex flex-col gap-4 sm:gap-8 flex-grow">
            <h1 className={`${pageTitleStyles} text-2xl sm:text-3xl md:text-4xl`}>Browse Groups</h1>

            <form
              key={search}
              action={async (formData: FormData) => {
                'use server'
                const searchString = formData.get('search') as string
                redirect(searchString ? `/browse?search=${searchString}` : '/browse')
              }}
            >
              <div className={formGroupStyles}>
                <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                  <div className="flex relative w-full sm:max-w-md">
                    <Input
                      defaultValue={search}
                      placeholder="basketball, programming, crafting, etc."
                      name="search"
                      id="group"
                      className="w-full"
                    />
                    {search && (
                      <Button size="icon" variant="link" className="absolute right-1" asChild>
                        <Link href={`/browse`}>
                          <XIcon />
                        </Link>
                      </Button>
                    )}
                  </div>
                  <SubmitButton className="w-full sm:w-auto">Search</SubmitButton>
                </div>
              </div>
            </form>
          </div>
        </div>
      </PageHeader>
    </>
  )
}
