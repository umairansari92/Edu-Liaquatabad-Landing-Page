export default function manifest() {
  return {
    name: 'Edu Liaquatabad — Education Department Liaquatabad Town (TMC)',
    short_name: 'Edu Liaquatabad',
    description:
      'Public education website for Town Municipal Corporation (TMC) Liaquatabad Town — schools directory, public notices, curriculum guides, and portal sign-in.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8FBFD',
    theme_color: '#29572D',
    icons: [
      {
        src: '/pwa-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
