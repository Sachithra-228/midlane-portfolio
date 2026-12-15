# Midlane: concept website

A concept website made by SYNCODE from the public Instagram of Midlane (@midlanesl), a Sri Lankan live band. Plain HTML, CSS and JavaScript. No build step: open `index.html` or deploy the folder as it is.

**Concept: "Soundcheck".** An equaliser loader, a hero where stage photos strobe in, the debut album *Mada Mawatha* with live songs, eight playable drum and instrument pads (the sounds are made in the browser with Web Audio, no audio files, and you can record a few seconds and loop it), live video cards, a gig list, a black and white photo wall that turns to colour on hover, and a booking form that prepares a WhatsApp message.

## How booking works
There is no server. The visitor picks "Concert & corporate" or "Private event", fills in name, date and venue, and the site opens WhatsApp (`wa.me/<number>?text=...`) for them to send. Each type goes to the matching booking number from the Instagram bio, and has a `tel:` call button. Nothing is stored or sent by the website.

## Sources (all public)
- Instagram: https://www.instagram.com/midlanesl/ (bio, booking numbers "Concerts & Corporate Events +94 76 000 0991", "Private Events +94 77 770 0991", 11.2K followers, as of 15 Dec 2026)
- Album link from the bio: https://bonfire.vyd.co/MadaMawatha
- Posts used: DgpbtXeCNQs (Ultimate Band Show 2026 photos), reels DgulSgmgtFg (Amathaka Kala live), Dgh0JflF1MQ (Paweela Live), Dg7iZiFynKA (Pop Culture Music Festival teaser). Videos play through Instagram's official embed.
- Gig list: announcement posts from the organisers' accounts (@jingles.2026 post DgmrIs0CkAj and others, and @escape_events_sl post DgkH6eBGRGe).
- Two photos from the post DgxVlOeGdiY by @vinuja.music, credited on the site.

## Please confirm with the band before sharing publicly
1. **Bookings go to real phones.** Messages from a deployed demo reach +94 76 000 0991 and +94 77 770 0991. Confirm both are on WhatsApp and that they want this.
2. **Photographers.** The Ultimate Band Show photos were posted by the band, but the photographer is not credited in the caption. Confirm who to credit. Two photos by @vinuja.music need that person's approval.
3. **Gig list.** Jingles Christmas Festival (19 Dec 2026, Racecourse Colombo 07, 6:00 PM) and White Night NYE (31 Dec 2026, Imperial Court, Cinnamon Lakeside Colombo, 8:00 PM, with Infinity) come from posters by the organisers. Confirm the details and that the band wants them listed. No ticket links were added.
4. **Album.** "Mada Mawatha", "Amathaka Kala" (Track 02) and "Paweela" are named in the captions. The full track list, cover art and streaming platforms are not public, so none are shown. Confirm the album link is the right one.
5. **Video cards.** "Pop Culture Music Festival, exclusive live album act" is taken from the reel caption. The card backgrounds for Paweela and Pop Culture use stage photos because the reel covers were letterboxed.
6. **Merch.** A caption from 6 Dec 2026 says only black L and XL were left. Merch is not shown on the site because stock may have changed.
7. **Email.** The bio shows an email that is cut off ("midlanebandsl@gmail..."), so no email is shown. Add the full address if wanted.
8. **Band member names.** None are named in the public captions, so none appear.
9. **Counts.** Follower and post counts are not shown on the site.
10. **Fonts.** Anton, Archivo and Permanent Marker load from Google Fonts. Fallbacks are used offline.

## Structure
- `index.html`, `style.css`, `script.js`
- `assets/img/` resized photos
- `assets/favicon.svg`, `favicon.ico`, `assets/apple-touch-icon.png`
- Before deploying, the `og:image` in `index.html` should be an absolute URL of the live site.
