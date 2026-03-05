## Packages
qrcode.react | Generating downloadable QR codes in the admin dashboard
html5-qrcode | Scanning QR codes using the device camera on the customer mobile view

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  display: ["var(--font-display)"],
  body: ["var(--font-body)"],
}

API endpoints assume standard REST patterns as defined in shared/routes.ts.
Cart and offline order sync relies on localStorage and the window 'online' event.
Image uploads use FormData sent to /api/upload.
