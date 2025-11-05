"use client"

import React from "react"

import { useCallback, useRef, useEffect } from "react"

/**
 * Debounced search hook for filtering data
 */
export function useDebouncedSearch(onSearch: (value: string) => void, delay = 300) {
  const timeoutRef = useRef<NodeJS.Timeout>()

  const search = useCallback(
    (value: string) => {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        onSearch(value)
      }, delay)
    },
    [onSearch, delay],
  )

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  return search
}

/**
 * Confirm dialog hook for destructive actions
 */
export function useConfirmDialog() {
  const [open, setOpen] = React.useState(false)
  const [data, setData] = React.useState<{
    title: string
    description: string
    onConfirm: () => void | Promise<void>
  } | null>(null)

  const confirm = useCallback((title: string, description: string, onConfirm: () => void | Promise<void>) => {
    setData({ title, description, onConfirm })
    setOpen(true)
  }, [])

  return { open, setOpen, data, confirm }
}
