const store = 'https://sanoora.pages.dev'

export async function onRequest({ request }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
  }
  const url = new URL(request.url)
  if (url.pathname === '/courses') return Response.redirect(`${url.origin}/courses/${url.search}`, 301)
  const path = url.pathname.slice('/courses'.length)
  return fetch(`${store}${path}${url.search}`, { method: request.method })
}
