import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'motion/react'
import { siteContent } from '../../constant/websiteContent'

const MILESTONES = [0, 25, 50, 75, 100]
const STATUS_CAPTIONS = [
    'WELCOME TO MY PORTFOLIO',
    'HANG ON TIGHT',
    'WE ARE ALMOST THERE!',
    'GREAT THINGS TAKE TIME',
    'WELCOME!',
]
const ROLE_LABELS = [
    siteContent.hero.titleStart,
    ...siteContent.hero.typingAnimation.filter((item) => typeof item === 'string').slice(0, 3),
    siteContent.hero.titleStart,
].map((label) => label.toUpperCase())
const SESSION_KEY = 'portfolio-kinetic-preloader-complete'
const STEP_DURATION = 650
const ACCELERATED_STEP_DURATION = 500
const HOLD_DURATION = 400
const EXIT_DURATION = 600

/**
 * @typedef {Object} KineticPreloaderProps
 * @property {() => void} onComplete
 * @property {boolean} [oncePerSession=false]
 */

/** @param {KineticPreloaderProps} props */
function KineticPreloader({ onComplete, oncePerSession = false }) {
    const [milestoneIndex, setMilestoneIndex] = useState(0)
    const [pageReady, setPageReady] = useState(false)
    const [isExiting, setIsExiting] = useState(false)
    const onCompleteRef = useRef(onComplete)
    onCompleteRef.current = onComplete

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const alreadyCompleted = oncePerSession && window.sessionStorage.getItem(SESSION_KEY) === 'true'

        if (prefersReducedMotion || alreadyCompleted) {
            if (oncePerSession && !alreadyCompleted) {
                window.sessionStorage.setItem(SESSION_KEY, 'true')
            }
            onCompleteRef.current()
            return undefined
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        let cancelled = false
        let timeoutId
        let contentReady =
            document.readyState === 'complete' || document.fonts?.status === 'loaded'

        const markContentReady = () => {
            if (cancelled) return
            contentReady = true
            setPageReady(true)
        }

        if (contentReady) {
            setPageReady(true)
        } else {
            window.addEventListener('load', markContentReady, { once: true })
            document.fonts?.ready.then(markContentReady)
        }

        const advanceMilestone = (index) => {
            if (cancelled) return

            const nextIndex = index + 1
            setMilestoneIndex(nextIndex)

            if (nextIndex === MILESTONES.length - 1) {
                timeoutId = window.setTimeout(() => {
                    if (cancelled) return

                    setIsExiting(true)
                    timeoutId = window.setTimeout(() => {
                        if (cancelled) return
                        if (oncePerSession) {
                            window.sessionStorage.setItem(SESSION_KEY, 'true')
                        }
                        onCompleteRef.current()
                    }, EXIT_DURATION)
                }, HOLD_DURATION)
                return
            }

            timeoutId = window.setTimeout(
                () => advanceMilestone(nextIndex),
                contentReady ? ACCELERATED_STEP_DURATION : STEP_DURATION,
            )
        }

        timeoutId = window.setTimeout(
            () => advanceMilestone(0),
            contentReady ? ACCELERATED_STEP_DURATION : STEP_DURATION,
        )

        return () => {
            cancelled = true
            window.clearTimeout(timeoutId)
            window.removeEventListener('load', markContentReady)
            document.body.style.overflow = previousOverflow
        }
    }, [oncePerSession])

    const percentage = MILESTONES[milestoneIndex]
    const ghostPercentage = MILESTONES[milestoneIndex === 0 ? 1 : milestoneIndex - 1]
    const transition = { duration: pageReady ? 0.5 : 0.65, ease: [0.22, 1, 0.36, 1] }

    return (
        <Motion.div
            className="fixed inset-0 z-50 bg-accent text-primary"
            initial={false}
            animate={{
                opacity: isExiting ? 0 : 1,
                scale: isExiting ? 1.02 : 1,
                y: isExiting ? -8 : 0,
            }}
            transition={{
                duration: isExiting ? EXIT_DURATION / 1000 : 0.2,
                ease: [0.22, 1, 0.36, 1],
            }}
            style={{ pointerEvents: isExiting ? 'none' : 'auto' }}
        >
            <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-between px-6 py-8 md:px-12 md:py-10">
                <div className="h-6 overflow-hidden font-mono text-xs font-semibold tracking-[0.2em] md:text-sm">
                    <AnimatePresence mode="wait" initial={false}>
                        <Motion.p
                            key={ROLE_LABELS[milestoneIndex]}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            aria-hidden="true"
                        >
                            {ROLE_LABELS[milestoneIndex]}
                        </Motion.p>
                    </AnimatePresence>
                </div>

                <div className="flex w-full items-center gap-5 md:gap-10">
                    <div
                        className="relative flex w-32 shrink-0 items-center justify-start overflow-hidden text-6xl font-black leading-none tracking-[-0.08em] tabular-nums md:w-52 md:text-8xl"
                        role="status"
                        aria-live="polite"
                        aria-atomic="true"
                    >
                        <span className="sr-only">Loading {percentage}%</span>
                        <span aria-hidden="true" className="relative block">
                            <Motion.span
                                key={`ghost-${ghostPercentage}`}
                                className="absolute inset-0 flex items-center text-primary"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 0.14, y: -16 }}
                                transition={transition}
                            >
                                {ghostPercentage}%
                            </Motion.span>
                            <AnimatePresence mode="wait" initial={false}>
                                <Motion.span
                                    key={percentage}
                                    className="relative block"
                                    initial={{ opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -24 }}
                                    transition={transition}
                                >
                                    {percentage}%
                                </Motion.span>
                            </AnimatePresence>
                        </span>
                    </div>

                    <div
                        className="relative h-[3px] min-w-0 flex-1 overflow-hidden rounded-full bg-primary/20"
                        aria-hidden="true"
                    >
                        <Motion.div
                            className="absolute inset-0 origin-left rounded-full bg-primary"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: percentage / 100 }}
                            transition={transition}
                        />
                    </div>
                </div>

                <div className="h-6 overflow-hidden text-center font-mono text-xs font-semibold tracking-[0.18em] md:text-sm">
                    <AnimatePresence mode="wait" initial={false}>
                        <Motion.p
                            key={STATUS_CAPTIONS[milestoneIndex]}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            aria-hidden="true"
                        >
                            {STATUS_CAPTIONS[milestoneIndex]}
                        </Motion.p>
                    </AnimatePresence>
                </div>
            </div>
        </Motion.div>
    )
}

export default KineticPreloader
