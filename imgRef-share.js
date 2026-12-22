/*
    Makes imgRef.htm installable, and shows an image sent from the Android share menu (received by imgRef-sw.js)
*/

navigator.serviceWorker?.register('imgRef-sw.js', { scope: 'imgRef' })
    .catch(err => console.warn('Service worker registration failed:', err));

async function showSharedImage()
{
    const cache = await caches.open('imgRef-share');
    const response = await cache.match('imgRef-shared-image');

    response ?
        document.querySelector('img#reference').src = URL.createObjectURL(await response.blob()) :
            alert('No image was received. Try sharing it again, or use the browse button.');
}

if (new URLSearchParams(location.search).has('shared'))
    showSharedImage();
