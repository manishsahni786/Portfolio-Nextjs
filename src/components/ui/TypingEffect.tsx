'use client'

import { useState, useEffect } from 'react'
import { usePrefersReducedMotion as useReducedMotion } from '@/hooks/useUniverseControls'

interface TypingEffectProps {
  words: string[]
  speed?: number
  deleteSpeed?: number
}

export default function TypingEffect({ words, speed = 80, deleteSpeed = 50 }: TypingEffectProps) {
  const reducedMotion = useReducedMotion()
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (reducedMotion || words.length === 0) return
    const currentWord = words[wordIndex % words.length]

    let delay: number
    if (!isDeleting) {
      delay = text === currentWord ? 1500 : speed
    } else {
      delay = text === '' ? 320 : deleteSpeed
    }

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (text.length < currentWord.length) {
          setText(currentWord.slice(0, text.length + 1))
        } else {
          setIsDeleting(true)
        }
      } else {
        if (text.length > 0) {
          setText(currentWord.slice(0, text.length - 1))
        } else {
          setIsDeleting(false)
          setWordIndex((prev) => (prev + 1) % words.length)
        }
      }
    }, delay)

    return () => clearTimeout(timeout)
  }, [text, wordIndex, isDeleting, words, speed, deleteSpeed, reducedMotion])

  const displayText = reducedMotion ? words[0] ?? '' : text

  return (
    <span aria-label={words.join(', ')} className="inline-flex items-center">
      <span aria-hidden="true">
        {displayText}
        <span
          className={`inline-block w-[3px] h-[1em] bg-cyan-400 rounded-full ml-1.5 align-middle shadow-[0_0_10px_rgba(34,211,238,0.8)] ${reducedMotion ? '' : 'animate-pulse'}`}
        />
      </span>
    </span>
  )
}
