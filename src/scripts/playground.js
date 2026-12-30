import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

const STYLE = 'https://tiles.openfreemap.org/styles/liberty'
const FRANCE = [-5.2, 41.3, 9.6, 51.1]
const MIN_LENGTH = 3
// While typing or moving the map, at most one search in this time: the last one is always sent.
const SEARCH_INTERVAL = 250 // ms
const PAUSE_AFTER_TOO_MANY = 3000 // ms
const TIMEOUT = 8000 // ms
// Below this zoom, the center of the map says nothing about what is looked for.
const PLACE_MIN_ZOOM = 8
// To search again around a place clicked on the map.
const PLACE_ZOOM = 12
// A click on the map gives the nearest addresses, up to this distance.
const REVERSE_LIMIT = 5
const REVERSE_MAX_DISTANCE = 50 // m
const ZOOMS = { municipality: 12, locality: 14, street: 15.5, housenumber: 17 }

const root = document.querySelector('#playground')
const $ = selector => root.querySelector(selector)
const texts = JSON.parse(root.dataset.texts)
const input = $('input')
const { placeholder } = input
const message = $('.demo-message')
const examples = $('.demo-examples')
const list = $('ol')
const json = $('.demo-json')
const link = $('.demo-request a')
const time = $('.demo-time')
const jsonButton = $('.demo-request button')
// Not on the page of the demo, which already has the whole screen.
const expandButton = $('.demo-expand')
const dialog = document.querySelector('.demo-dialog')
const caption = $('.map-caption span')
const wholeAreaButton = $('.map-caption button')

let maplibre, map
let loading // Promise of the map.
let markers = []
let place // Where to search around: { center, zoom }, chosen by the person on the map. Everywhere without it.
let placeMarker
let shown // Position of the result chosen, or of the point clicked: the map went there by itself.
let current // AbortController of the last request.
let timer
let nextSearch = 0 // Time of the next search allowed.
let last // Last search answered, not to send it again.
let following = false // Whether the search follows the map: not once a result is chosen.

function setPlace(newPlace) {
  place = newPlace
  placeMarker?.remove()
  if (place) {
    const element = Object.assign(document.createElement('i'), { className: 'demo-place' })
    placeMarker = new maplibre.Marker({ element }).setLngLat(place.center).addTo(map)
  }
  showCaption()
}

/** Moves the map back to where the search is. */
function showPlace() {
  shown = undefined
  if (place) map.flyTo({ ...place, speed: 2.5 })
  else map?.fitBounds(FRANCE, { speed: 2.5 })
}

function showCaption() {
  const searching = input.value.trim().length >= MIN_LENGTH
  caption.textContent = place ? texts.aroundPlace : searching ? texts.wholeArea : texts.clickMap
  wholeAreaButton.hidden = !place
  input.placeholder = input.ariaLabel = place ? texts.searchAround : placeholder
}

function drawCircle(ring) {
  map?.getSource('circle')?.setData({ type: 'Polygon', coordinates: [ring] })
}

function getCircle(lng, lat, radius) {
  const height = radius / 111320
  const width = height / Math.cos((lat * Math.PI) / 180)
  return Array.from({ length: 65 }, (_, i) => {
    const angle = (i / 32) * Math.PI
    return [lng + width * Math.cos(angle), lat + height * Math.sin(angle)]
  })
}

function removeMarkers() {
  markers.forEach(marker => marker.remove())
  markers = []
}

function say(text) {
  message.textContent = text
}

function clear() {
  current?.abort()
  clearTimeout(timer)
  last = undefined
  removeMarkers()
  drawCircle([])
  list.replaceChildren()
  json.textContent = ''
  link.textContent = ''
  link.removeAttribute('href')
  time.textContent = ''
  jsonButton.hidden = true
  showJson(false)
}

function showJson(visible) {
  jsonButton.setAttribute('aria-pressed', visible)
  json.hidden = !visible
  list.hidden = visible
  message.hidden = visible
}

function showStart() {
  clear()
  say(texts.start)
  examples.hidden = false
}

async function getStyle() {
  const style = await (await fetch(STYLE)).text()
  // The names of the countries and of the large cities, in the language of the page.
  const content = JSON.parse(style.replaceAll('"name_en"', `"name:${document.documentElement.lang}"`))
  content.sources.circle = { type: 'geojson', data: { type: 'Polygon', coordinates: [[]] } }
  content.layers.push(
    { id: 'circle', type: 'fill', source: 'circle', paint: { 'fill-color': '#2f7a55', 'fill-opacity': 0.15 } },
    { id: 'circle-line', type: 'line', source: 'circle', paint: { 'line-color': '#2f7a55', 'line-width': 2 } }
  )
  return content
}

async function call(path, params) {
  current?.abort()
  const controller = (current = new AbortController())
  const url = new URL(path, root.dataset.api)
  url.search = new URLSearchParams(params)
  const start = performance.now()
  try {
    const response = await fetch(url, {
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(TIMEOUT)])
    })
    if (!response.ok) throw Object.assign(new Error(response.statusText), { status: response.status })
    const content = await response.json()
    if (controller.signal.aborted) return
    link.href = url
    link.textContent = `GET ${decodeURIComponent(url.pathname + url.search.replaceAll('+', ' '))}`
    time.textContent = `${Math.round(performance.now() - start)} ms`
    json.textContent = JSON.stringify(content, null, 2)
    jsonButton.hidden = false
    return content.features
  } catch (error) {
    if (controller.signal.aborted) return
    clear()
    if (error.status === 429) nextSearch = Date.now() + PAUSE_AFTER_TOO_MANY
    say(error.status === 429 ? texts.tooMany : texts.unavailable)
  }
}

function formatDistance(meters) {
  if (meters < 1000) return `${meters} m`
  const km = meters / 1000
  return `${km.toLocaleString(document.documentElement.lang, { maximumFractionDigits: km < 10 ? 1 : 0 })} km`
}

function choose(feature, index) {
  following = false
  list.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-current', i === index))
  markers.forEach((marker, i) => marker.getElement().classList.toggle('current', i === index))
  if (!last) return // All the addresses around the point clicked are already on the screen.
  shown = feature.geometry.coordinates
  map?.flyTo({
    center: shown,
    zoom: Math.max(ZOOMS[feature.properties.type] ?? 15, map.getZoom() > 17 ? 17 : 0),
    speed: 2.5
  })
}

function getItem(feature, index, withDistance) {
  const { label, context, distance, score } = feature.properties
  const button = document.createElement('button')
  button.type = 'button'
  const name = document.createElement('strong')
  name.textContent = label
  const details = document.createElement('span')
  details.textContent = [withDistance && distance >= 0 && formatDistance(distance), context]
    .filter(Boolean)
    .join(' · ')
  button.append(name, details)
  if (score !== undefined) {
    const value = document.createElement('b')
    value.textContent = score.toFixed(2)
    value.title = texts.score
    button.append(value)
  }
  button.addEventListener('click', () => choose(feature, index))
  const item = document.createElement('li')
  item.append(button)
  return item
}

function getMarker(feature, index) {
  const element = document.createElement('button')
  element.type = 'button'
  element.className = 'demo-marker'
  element.title = feature.properties.label
  element.tabIndex = -1 // The list gives the same choice.
  element.addEventListener('click', event => {
    event.stopPropagation()
    choose(feature, index)
  })
  return new maplibre.Marker({ element, anchor: 'bottom' }).setLngLat(feature.geometry.coordinates).addTo(map)
}

function show(features, withDistance) {
  removeMarkers()
  list.replaceChildren(...features.map((feature, index) => getItem(feature, index, withDistance)))
  if (map) markers = features.map(getMarker)
}

async function search() {
  clearTimeout(timer)
  showCaption()
  const q = input.value.trim()
  if (q.length < MIN_LENGTH) {
    showStart()
    return
  }
  examples.hidden = true
  const [lon, lat] = place?.center ?? []
  const params = { q, ...(place && { lat: lat.toFixed(4), lon: lon.toFixed(4) }) }
  const key = JSON.stringify(params)
  if (last?.key === key) return last.features
  nextSearch = Date.now() + SEARCH_INTERVAL
  const features = await call('/search/', params)
  if (!features) return
  last = { key, features }
  drawCircle([])
  show(features, Boolean(params.lat))
  say(features.length ? '' : texts.noResult)
  return features
}

function searchSoon() {
  clearTimeout(timer)
  timer = setTimeout(search, Math.max(0, nextSearch - Date.now()))
}

async function reverse({ lng, lat }) {
  clear()
  examples.hidden = true
  following = false
  input.value = ''
  shown = [lng, lat]
  setPlace({ center: shown, zoom: PLACE_ZOOM })
  const circle = getCircle(lng, lat, REVERSE_MAX_DISTANCE)
  drawCircle(circle)
  const bounds = circle.reduce((box, position) => box.extend(position), new maplibre.LngLatBounds())
  map.fitBounds(bounds, { padding: { top: 45, bottom: 15, left: 15, right: 15 }, speed: 2.5 })
  const features = await call('/reverse/', {
    lat: lat.toFixed(6),
    lon: lng.toFixed(6),
    limit: REVERSE_LIMIT,
    max_distance: REVERSE_MAX_DISTANCE
  })
  if (!features) return
  show(features, true)
  const text = features.length ? texts.nearest : texts.noAddress
  say(text.replace('{distance}', formatDistance(REVERSE_MAX_DISTANCE)))
}

async function play({ q, center, zoom, lat, lon }) {
  await loadMap()
  shown = undefined
  if (center) map?.jumpTo({ center, zoom })
  else map?.fitBounds(FRANCE, { animate: false })
  if (lat) {
    if (map) reverse({ lng: lon, lat })
    return
  }
  setPlace(map && center && { center, zoom })
  following = true
  input.value = q
  search()
}

function loadMap() {
  return (loading ??= createMap().catch(() => {
    // Without WebGL or without network, the search works without the map.
    map = undefined
    $('.map').hidden = true
    examples.lastElementChild.hidden = true
  }))
}

async function createMap() {
  maplibre = await import('maplibre-gl')
  maplibre.setWorkerUrl(workerUrl)
  map = new maplibre.Map({
    container: $('.map-canvas'),
    style: await getStyle(),
    bounds: FRANCE,
    attributionControl: { compact: true },
    // Nothing to scroll around the map when it has the whole screen: the wheel zooms.
    cooperativeGestures: Boolean(dialog && !dialog.open),
    dragRotate: false,
    pitchWithRotate: false,
    locale: texts.map
  })
  map.touchZoomRotate.disableRotation()
  map.addControl(new maplibre.NavigationControl({ showCompass: false }), 'top-right')
  map.on('click', event => {
    // The second click of a double click zooms.
    if (event.originalEvent.detail === 1) reverse(event.lngLat.wrap())
  })
  map.on('moveend', event => {
    if (!event.originalEvent) return
    // As long as the result chosen is on the screen, the person looks around it.
    if (shown && map.getBounds().contains(shown)) return
    shown = undefined
    const zoom = map.getZoom()
    setPlace(zoom < PLACE_MIN_ZOOM ? undefined : { center: map.getCenter().wrap().toArray(), zoom })
    if (following) searchSoon()
  })
  showCaption()
}

/** The whole page is a dialog, where the tool moves. The browser also closes it with Escape. */
function expand() {
  const gap = document.createElement('div')
  gap.style.height = `${root.offsetHeight}px`
  root.replaceWith(gap)
  dialog.append(root)
  dialog.showModal()
  dialog.addEventListener('close', () => reduce(gap), { once: true })
  expandButton.textContent = texts.reduce
  map?.cooperativeGestures.disable()
  map?.resize()
  input.focus()
}

function reduce(gap) {
  gap.replaceWith(root)
  expandButton.textContent = texts.expand
  map?.cooperativeGestures.enable()
  map?.resize()
  expandButton.focus({ preventScroll: true })
}

input.addEventListener('input', () => {
  following = true
  if (shown) showPlace()
  searchSoon()
})
$('form').addEventListener('submit', async event => {
  event.preventDefault()
  await search()
  list.querySelector('button')?.click()
})
root.addEventListener('keydown', event => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
  if (!step || event.target.closest('.map')) return
  const stops = [input, ...root.querySelectorAll('li button')].filter(element => element.checkVisibility())
  const next = stops[stops.indexOf(event.target) + step]
  if (!stops.includes(event.target) || !next) return
  event.preventDefault()
  next.focus()
})
wholeAreaButton.addEventListener('click', () => {
  following = true
  setPlace()
  showPlace()
  search()
})
expandButton?.addEventListener('click', () => (dialog.open ? dialog.close() : expand()))
jsonButton.addEventListener('click', () => showJson(json.hidden))
root.querySelectorAll('[data-example]').forEach(button =>
  button.addEventListener('click', () => play(JSON.parse(button.dataset.example)))
)
// The map is heavy: load it when the tool is on the screen.
new IntersectionObserver((entries, observer) => {
  if (!entries.some(entry => entry.isIntersecting)) return
  observer.disconnect()
  loadMap()
}).observe(root)
