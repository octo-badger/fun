/*
    Service worker for imgRef.htm. Receives images from the Android share menu (see share_target in imgRef.webmanifest),
    keeps the latest one in a cache, then opens the viewer, which reads it back (see imgRef-share.js)
*/

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e =>
{
    if (e.request.method === 'POST' && new URL(e.request.url).pathname.endsWith('/imgRef-share'))
        e.respondWith(receiveImage(e.request));
});

async function receiveImage(request)
{
    const cache = await caches.open('imgRef-share');
    await cache.delete('imgRef-shared-image');                                      // never show the previous image if this share fails

    try
    {
        const image = (await request.formData()).get('image');
        if (image?.size)
            await cache.put('imgRef-shared-image', new Response(image));
    }
    catch (err)
    {
        console.warn('Reading the shared image failed:', err);
    }

    return Response.redirect('imgRef.htm?shared', 303);
}
