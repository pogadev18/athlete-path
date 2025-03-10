'use client'

import clsx from 'clsx'
import { FC } from 'react'

type SubstackSubscribeProps = {
  bgWhite?: boolean
  height?: string
}

export const SubstackSubscribe: FC<SubstackSubscribeProps> = ({ bgWhite, height = '320' }) => {
  return (
    <iframe
      src="https://athletepath.substack.com/embed"
      height={height}
      className={clsx('w-full rounded-md', {
        bgWhite: '!bg-white'
      })}
      frameBorder="0"
      scrolling="no"
    ></iframe>
  )
}
