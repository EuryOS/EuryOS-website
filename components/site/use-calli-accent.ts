"use client"

import { useSyncExternalStore } from "react"
import {
  accentStorageKey,
  calliAccents,
  defaultAccent,
  type CalliAccent,
} from "@/lib/calli-appearance"

const changeEvent = "calli-accent-change"

function getAccent(): CalliAccent {
  const value = document.documentElement.dataset.calliAccent
  return calliAccents.find(({ id }) => id === value)?.id ?? defaultAccent
}

function subscribe(listener: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key !== accentStorageKey && event.key !== null) return
    const match = calliAccents.find(({ id }) => id === event.newValue)
    document.documentElement.dataset.calliAccent = match?.id ?? defaultAccent
    listener()
  }

  window.addEventListener(changeEvent, listener)
  window.addEventListener("storage", handleStorage)
  return () => {
    window.removeEventListener(changeEvent, listener)
    window.removeEventListener("storage", handleStorage)
  }
}

export function setCalliAccent(accent: CalliAccent) {
  document.documentElement.dataset.calliAccent = accent
  try {
    window.localStorage.setItem(accentStorageKey, accent)
  } catch {
    // The active page can still change color when storage is unavailable.
  }
  window.dispatchEvent(new Event(changeEvent))
}

export function useCalliAccent() {
  return useSyncExternalStore(subscribe, getAccent, () => defaultAccent)
}
