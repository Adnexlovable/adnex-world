

## Update showroom map with exact location

I'm ready to swap the generic Muscat map for your exact showroom pin — I just need the location from you.

### What I need from you

Please reply with **one** of these (a Google Maps share link is best):

1. **Google Maps share link** — open the showroom in Google Maps → Share → Copy link
2. **Full street address** — e.g. "Building 123, Way 4567, Al Ghubrah, Muscat"
3. **GPS coordinates** — e.g. `23.5880, 58.3829`
4. **Plus Code** — e.g. `JFR4+8C Muscat, Oman`

### What will change once you send it

**`src/lib/contact.ts`**
- Update `CONTACT.address` with the readable street address
- Replace `CONTACT.mapEmbed` with a precise embed URL (`q=<address or lat,lng>` + `z=17`) so the iframe drops a pin on the showroom instead of centering on Muscat city

**`src/components/adnex/ContactSection.tsx`**
- Update the iframe `title` to reflect the new address
- Add an "Open in Google Maps" link below the map using `https://www.google.com/maps/search/?api=1&query=...` so mobile visitors can launch turn-by-turn directions in one tap

**`src/contexts/LanguageContext.tsx`**
- Update the `contact.location` value (and any other affected keys) in both EN and AR so the address shows correctly when users toggle Arabic

No layout, styling, glow, or grid changes — the existing contact section design stays exactly as it is.

