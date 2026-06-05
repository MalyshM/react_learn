import { Flex } from 'antd'
import type { PropsWithChildren } from 'react'

export default function Board({ children }: PropsWithChildren) {
  return (
    <Flex gap={16} style={{ minWidth: 900, padding: '4px 0' }} align="flex-start">
      {children}
    </Flex>
  )
}

