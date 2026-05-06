import { useState, useEffect, useRef, useCallback } from 'react'
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import styles from './LocationScreen.module.css'

const FALLBACK = { lat: 12.9352, lng: 77.6245 }
const NOMINATIM = 'https://nominatim.openstreetmap.org'

function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <circle cx="7" cy="7" r="5.5" stroke="#bbb" strokeWidth="1.7" />
      <path d="M11 11L15 15" stroke="#bbb" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="23" height="28" viewBox="0 0 36 44" fill="none">
      <path d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 26 18 26s18-12.5 18-26C36 8.06 27.94 0 18 0Z" fill="#E91E8C" />
      <circle cx="18" cy="17" r="6" fill="white" />
    </svg>
  )
}

function RadioIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="9" stroke="#E91E8C" strokeWidth="2" />
      <circle cx="11" cy="11" r="4" fill="#E91E8C" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="#555" strokeWidth="1.5" />
      <path d="M8 7v4" stroke="#555" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="5" r="0.75" fill="#555" />
    </svg>
  )
}

function CurrentLocIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" fill="#E91E8C" />
      <circle cx="12" cy="12" r="8" stroke="#E91E8C" strokeWidth="2" />
      <line x1="12" y1="2" x2="12" y2="5" stroke="#E91E8C" strokeWidth="2" strokeLinecap="round" />
      <line x1="12" y1="19" x2="12" y2="22" stroke="#E91E8C" strokeWidth="2" strokeLinecap="round" />
      <line x1="2" y1="12" x2="5" y2="12" stroke="#E91E8C" strokeWidth="2" strokeLinecap="round" />
      <line x1="19" y1="12" x2="22" y2="12" stroke="#E91E8C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function PinCardIcon() {
  return (
    <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
      <path d="M10 0C4.477 0 0 4.477 0 10c0 7.5 10 14 10 14s10-6.5 10-14C20 4.477 15.523 0 10 0Z" fill="#E91E8C" />
      <circle cx="10" cy="9.5" r="3.5" fill="white" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M6 4l4 4-4 4" stroke="#bbb" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckSmallIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M2.5 6.5L5.5 9.5L10.5 4" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BoltIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
      <path d="M13 2L4.5 13.5H11L10 22L19.5 10H13L13 2Z" fill="#E91E8C" />
    </svg>
  )
}

function MapDragHandler({ onMoveEnd }) {
  useMapEvents({
    moveend(e) {
      const c = e.target.getCenter()
      onMoveEnd(c.lat, c.lng)
    },
  })
  return null
}

function RecenterMap({ target }) {
  const map = useMap()
  const prevTarget = useRef(null)
  useEffect(() => {
    if (!target) return
    if (
      prevTarget.current &&
      prevTarget.current.lat === target.lat &&
      prevTarget.current.lng === target.lng
    ) return
    prevTarget.current = target
    map.setView([target.lat, target.lng], 15, { animate: true, duration: 0.6 })
  }, [map, target])
  return null
}

async function reverseGeocode(lat, lng) {
  const res = await fetch(
    `${NOMINATIM}/reverse?lat=${lat}&lon=${lng}&format=json`,
    { headers: { 'Accept-Language': 'en' } }
  )
  const d = await res.json()
  const parts = [d.address?.road, d.address?.suburb || d.address?.neighbourhood].filter(Boolean)
  const secondary = [
    d.address?.city || d.address?.town || d.address?.village,
    d.address?.state,
    d.address?.postcode,
  ].filter(Boolean).join(', ')
  return {
    primary: parts.join(', ') || d.address?.city || 'Unknown location',
    full: secondary,
  }
}

async function searchPlaces(query) {
  const res = await fetch(
    `${NOMINATIM}/search?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1`,
    { headers: { 'Accept-Language': 'en' } }
  )
  return res.json()
}

export default function LocationScreen({ onConfirm }) {
  const [mounted, setMounted] = useState(false)
  const [exiting, setExiting] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [coords, setCoords] = useState(FALLBACK)
  const [recenterTarget, setRecenterTarget] = useState(null)
  const [address, setAddress] = useState({ primary: '', full: '' })
  const [addressKey, setAddressKey] = useState(0)
  const [addressLoading, setAddressLoading] = useState(false)
  const [loadingLocation, setLoadingLocation] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)

  const searchDebounceRef = useRef(null)
  const geocodingRef = useRef(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      ({ coords: c }) => {
        const pos = { lat: c.latitude, lng: c.longitude }
        setCoords(pos)
        setRecenterTarget(pos)
      },
      () => { setRecenterTarget(FALLBACK) }
    )
  }, [])

  const fetchAddress = useCallback(async (lat, lng) => {
    if (geocodingRef.current) return
    geocodingRef.current = true
    setAddressLoading(true)
    try {
      const result = await reverseGeocode(lat, lng)
      setAddress(result)
      setAddressKey(k => k + 1)
    } catch {
      // ignore network errors
    } finally {
      setAddressLoading(false)
      geocodingRef.current = false
    }
  }, [])

  useEffect(() => {
    fetchAddress(coords.lat, coords.lng)
  }, [coords, fetchAddress])

  function handleMoveEnd(lat, lng) {
    if (confirmed) return
    setCoords({ lat, lng })
  }

  function handleCurrentLocation() {
    if (!navigator.geolocation) return
    setLoadingLocation(true)
    navigator.geolocation.getCurrentPosition(
      ({ coords: c }) => {
        const pos = { lat: c.latitude, lng: c.longitude }
        setCoords(pos)
        setRecenterTarget({ ...pos, _t: Date.now() })
        setLoadingLocation(false)
      },
      () => setLoadingLocation(false)
    )
  }

  function handleSearchInput(e) {
    const q = e.target.value
    setSearchQuery(q)
    clearTimeout(searchDebounceRef.current)
    if (!q.trim()) {
      setSearchResults([])
      setShowDropdown(false)
      return
    }
    searchDebounceRef.current = setTimeout(async () => {
      try {
        const results = await searchPlaces(q)
        setSearchResults(results)
        setShowDropdown(true)
      } catch {
        // ignore
      }
    }, 400)
  }

  function handleSelectResult(result) {
    const pos = { lat: parseFloat(result.lat), lng: parseFloat(result.lon) }
    setCoords(pos)
    setRecenterTarget({ ...pos, _t: Date.now() })
    setSearchQuery('')
    setSearchResults([])
    setShowDropdown(false)
  }

  const ctaEnabled = !addressLoading && !!address.primary && address.primary !== 'Unknown location'

  function handleConfirmLocation() {
    if (navigator.vibrate) navigator.vibrate(10)
    setExiting(true)
    setTimeout(() => onConfirm({ ...address, lat: coords.lat, lng: coords.lng }), 420)
  }

  function handleContinue() {
    setExiting(true)
    setTimeout(() => onConfirm({ ...address, lat: coords.lat, lng: coords.lng }), 420)
  }

  return (
    <div className={`${styles.shell} ${mounted ? styles.shellVisible : ''} ${exiting ? styles.shellExiting : ''}`}>

      {/* Map */}
      <div className={styles.mapWrap}>
        <MapContainer
          center={[FALLBACK.lat, FALLBACK.lng]}
          zoom={15}
          zoomControl={false}
          attributionControl={false}
          style={{ width: '100%', height: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />
          <MapDragHandler onMoveEnd={handleMoveEnd} />
          <RecenterMap target={recenterTarget} />
        </MapContainer>

        <div className={styles.pin}>
          <MapPinIcon />
        </div>

        <div className={`${styles.mapFloatingLabel} ${confirmed ? styles.mapFloatingLabelHidden : ''}`}>
          Move map to set exact location
        </div>

        <button
          className={`${styles.currentLocBtn} ${confirmed ? styles.currentLocBtnHidden : ''}`}
          type="button"
          onClick={handleCurrentLocation}
          disabled={loadingLocation}
        >
          <CurrentLocIcon />
          <span>{loadingLocation ? 'Locating…' : 'Use current location'}</span>
        </button>
      </div>

      {/* Bottom sheet */}
      <div className={styles.sheet}>
        <div className={styles.dragHandle} />

        <div className={styles.contentSwap}>

          {/* Pane A — location selection */}
          <div className={`${styles.pane} ${confirmed ? styles.paneExiting : styles.paneActive}`}>
            <div className={styles.sheetHeader}>
              <h2 className={styles.sheetTitle}>Set service location</h2>
              <p className={styles.sheetSubtitle}>Place the pin at your building entrance</p>
            </div>

            <div className={styles.sheetSearchWrap}>
              {showDropdown && searchResults.length > 0 && (
                <ul className={styles.dropdown}>
                  {searchResults.map((r) => (
                    <li
                      key={r.place_id}
                      className={styles.dropdownItem}
                      onMouseDown={() => handleSelectResult(r)}
                    >
                      <span className={styles.dropdownPrimary}>
                        {r.address?.road || r.address?.suburb || r.name || r.display_name.split(',')[0]}
                      </span>
                      <span className={styles.dropdownFull}>{r.display_name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={styles.detectedCard}>
              <div className={styles.detectedIconWrap}>
                <PinCardIcon />
              </div>
              <div className={styles.detectedText}>
                <span className={styles.detectedLabel}>
                  {addressLoading ? 'DETECTING ADDRESS' : 'PIN SET NEAR'}
                </span>
                <span className={styles.detectedPrimary}>
                  {addressLoading ? 'Finding your location...' : (address.primary || 'Move the map to set location')}
                </span>
                <span className={styles.detectedSub}>Confirm when the pin is at your building entrance.</span>
              </div>
              <button type="button" className={styles.changeLocationInsideBtn} onClick={(e) => e.preventDefault()}>
                Change
              </button>
            </div>
          </div>

          {/* Pane B — ETA confirmed */}
          <div className={`${styles.pane} ${confirmed ? styles.paneActive : styles.paneEntering}`}>
            <div className={styles.sheetHeader}>
              <h2 className={styles.sheetTitle}>Location confirmed</h2>
              <p className={styles.sheetSubtitle}>Your expert will arrive here</p>
            </div>

            <div className={styles.addressCardConfirmed}>
              <div className={styles.addressRow}>
                <div className={styles.addressIconWrap}>
                  <PinCardIcon />
                </div>
                <div className={styles.addressText}>
                  <p className={styles.addressPrimary}>{address.primary || '—'}</p>
                  {address.full ? <p className={styles.addressSubtitle}>{address.full}</p> : null}
                </div>
              </div>
              <button type="button" className={styles.changeLocationInsideBtn}>
                Change
              </button>
            </div>

            <p className={styles.confirmedSubtitle}>
              <span className={styles.etaGreenDot} />
              Experts arrive within <span className={styles.etaAccent}>12 mins</span> of booking
            </p>
          </div>

        </div>

        {/* CTA — outside both panes, never moves */}
        <div className={styles.ctaWrap}>
          <button
            className={`${styles.cta} ${confirmed ? styles.ctaConfirmed : ''}`}
            type="button"
            disabled={!ctaEnabled && !confirmed}
            onClick={confirmed ? handleContinue : handleConfirmLocation}
          >
            {confirmed ? 'Continue' : 'Confirm location'}
          </button>
        </div>
      </div>

    </div>
  )
}
