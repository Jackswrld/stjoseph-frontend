import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { getEvents } from '../../services/api'
import { mockReactionCounts } from '../../data/mockData'
import { getInvolvedBlocks } from '../../data/getInvolvedContent'
import EventCard from '../events/EventCard'
import EventModal from '../events/EventModal'
import ContentBlock from '../common/ContentBlock'

// Loads real upcoming events and reuses the existing cards, detail modal, and list states.
function EventsBlock() {
  const openerRef = useRef(null)
  const [events, setEvents] = useState([])
  const [next, setNext] = useState(null)
  const [page, setPage] = useState(1)
  const [count, setCount] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(false)
  const [moreError, setMoreError] = useState(false)
  const [eventSlug, setEventSlug] = useState(null)
  const showReactions = import.meta.env.VITE_SHOW_REACTIONS === 'true'
  const listItem = events.find((event) => event.slug === eventSlug)

  const loadFirstPage = useCallback(async (signal) => {
    setLoading(true)
    setError(false)
    try {
      const response = await getEvents({ page: 1, signal })
      setEvents(response.results)
      setNext(response.next)
      setCount(response.count)
      setPage(1)
    } catch (requestError) {
      if (requestError.name !== 'AbortError') setError(true)
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadFirstPage(controller.signal)
    return () => controller.abort()
  }, [loadFirstPage])

  async function loadMore() {
    const nextPage = page + 1
    setLoadingMore(true)
    setMoreError(false)
    try {
      const response = await getEvents({ page: nextPage })
      setEvents((current) => [...current, ...response.results])
      setNext(response.next)
      setCount(response.count)
      setPage(nextPage)
    } catch {
      setMoreError(true)
    } finally {
      setLoadingMore(false)
    }
  }

  const onViewDetails = useCallback((slug) => {
    openerRef.current = document.activeElement
    setEventSlug(slug)
  }, [])
  const closeEvent = useCallback(() => setEventSlug(null), [])
  const onToggleReaction = () => {}
  const heading = getInvolvedBlocks.events

  return (
    <ContentBlock
      id="events"
      className="get-involved__block get-involved__block--events"
      eyebrow={heading.eyebrow}
      title={heading.title}
    >
      <div className="events-page get-involved__events-list">
        <AnimatePresence>
          <EventModal slug={eventSlug} listItem={listItem} onClose={closeEvent} openerRef={openerRef} />
        </AnimatePresence>
        {loading ? (
          <div className="events-page__grid" aria-busy="true" aria-label="Loading events">
            {Array.from({ length: 6 }, (_, index) => <div className="event-card-skeleton" key={index} />)}
          </div>
        ) : null}
        {!loading && error ? (
          <div className="events-page__message" role="alert">
            <p>We couldn't load events. Please try again.</p>
            <button className="btn btn--outline" type="button" onClick={() => loadFirstPage()}>Try again</button>
          </div>
        ) : null}
        {!loading && !error && count === 0 ? (
          <p className="events-page__empty">No upcoming events right now. Please check back soon.</p>
        ) : null}
        {!loading && !error && events.length > 0 ? (
          <>
            <div className="events-page__grid">
              {events.map((event, index) => (
                <EventCard
                  key={event.id}
                  event={event}
                  index={index}
                  reactionCounts={mockReactionCounts}
                  onToggleReaction={onToggleReaction}
                  onViewDetails={onViewDetails}
                  showReactions={showReactions}
                />
              ))}
            </div>
            {moreError ? <p className="events-page__inline-error" role="alert">We couldn't load more events. Please try again.</p> : null}
            {next ? (
              <button className="events-page__load-more btn btn--outline" type="button" onClick={loadMore} disabled={loadingMore}>
                {loadingMore ? 'Loading…' : 'Load more events'}
              </button>
            ) : null}
          </>
        ) : null}
      </div>
    </ContentBlock>
  )
}

export default EventsBlock
