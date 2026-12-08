# Nysa – image prompts

Every image slot on the site shows a placeholder labelled `image · <slot>` until a real file is added.
Send the generated files back named after the slot (e.g. `hero.jpg`) and they'll be wired in
(`lib/content.ts` → `images.<slot>.src`).

**Shared style line (append to every prompt):**
> editorial luxury spa photography, warm low-key lighting, deep plum and aubergine shadows, soft gold highlights, blush pink accents, shallow depth of field, film grain, calm and quiet mood, no text, no logos, no watermark

Tip: for the people shots, keep faces turned away or out of frame. It looks more premium and avoids uncanny faces.

| Slot | Aspect | Where it shows |
|---|---|---|
| hero | 3:4 portrait | Big arched image in the hero (dark background) |
| philosophy | 4:5 portrait | Next to the philosophy paragraph |
| ritualDry … ritualFourHands | 4:3 landscape | Top image of each massage service card |
| spaceReception … spaceDetail | see below | Horizontal "Step inside" gallery |
| offer | 4:5 portrait | Monthly-packages section |

---

### hero — 3:4
**Option A (recommended): welcoming therapist.**
Editorial portrait of a graceful Indian spa therapist in her late 20s, standing in a candlelit luxury spa treatment room, warm genuine smile, looking at the camera, one hand open in a gentle welcoming gesture toward the room, the other resting at her waist. Glossy dark hair in a neat low bun with a small fresh white jasmine string. Tailored wrap-style spa tunic in deep plum (#5e1a49) with a slightly deeper V-neckline, thin gold piping along the neckline and cuffs, a tied sash at the waist, and a tiny gold lotus pin on the chest. Behind her, softly out of focus: a massage table dressed in cream linen with a deep plum runner, rolled white towels, a brass bowl of oil, glowing pillar candles, a pink lotus in a brass urli, plum velvet curtains, and warm amber lanterns. Framed from mid-thigh up, centred, with clear headroom above her for an arched crop, vertical 3:4. Rich golden rim light on her hair and shoulders and a soft key light on her face, natural skin texture, real hands with five fingers, 85mm lens look at f/2, shallow depth of field, premium Indian luxury-hotel spa campaign, warm, elegant, inviting, no text, no logos, no watermark.

**Option B: relaxed guest.**
A serene Indian woman in her late 20s lying face down on a massage table in a dimly lit private spa room, eyes closed, head resting on folded hands and turned slightly toward the camera with a peaceful expression, dark hair loosely tied up, a cream towel draped from her lower back down, a few pink lotus petals on her shoulder blade. Cream linen and a deep plum velvet runner on the table, a brass bowl of warm oil and three glowing pillar candles beside her, a pink lotus flower, deep plum velvet curtains behind, a brass vase with pink blossoms, golden candlelight on her skin, vertical 3:4 composition with her in the lower half and the dark curtains filling the upper half, cinematic, tasteful, calm, inviting.

### philosophy — 4:5
Close-up of a therapist's hands pouring golden massage oil from a small brass vessel into a cupped palm, droplets catching warm light, background soft blush and cream, tactile and calm.

## Massage service cards (7 images, all 4:3 landscape)

These sit at the top of each service card. Each prompt below is complete on its own: copy one block and paste it. They share the same room, uniform and lighting, so the seven cards look like one photoshoot. The client is a man in all of them, since most Nysa clients are men; the therapist stays a woman in the Nysa plum uniform (fitted knee-length plum wrap dress, short sleeves, deeper V-neck with gold piping, tied sash, long loose hair, eyes on her work).

### ritualDry — Dry Massage (4:3)
```
Horizontal 4:3 photograph inside a candlelit private spa room with deep plum velvet curtains, a massage table with cream linen and a plum runner, brass bowls, pillar candles and pink lotus flowers softly out of focus in the background. An Indian woman therapist in her late 20s with long, loose, wavy dark hair falling over one shoulder, wearing a fitted knee-length deep plum wrap dress with short sleeves, a deeper V-neckline edged in thin gold piping and a tied sash at the waist, leaning in over the table with her eyes lowered to her hands, calm and focused, lips relaxed, not smiling, framed from mid-thigh up, presses her palms firmly into the upper back of an Indian man in his early 30s lying face down on the table, short neat dark hair, light stubble, eyes closed, relaxed, acupressure-style, through a thin cream cotton sheet that covers the client from shoulders to legs; no oil visible. The client's face is turned to the side, peaceful. Subject centred with a little space on all sides, warm golden candlelight on skin, natural skin texture, real hands with five fingers, 50mm lens look, shallow depth of field, editorial luxury spa photography, deep plum shadows, soft gold highlights, film grain, premium Indian luxury spa campaign, calm and inviting, no text, no logos, no watermark.
```

### ritualCream — Cream Massage (4:3)
```
Horizontal 4:3 photograph inside a candlelit private spa room with deep plum velvet curtains, a massage table with cream linen and a plum runner, brass bowls, pillar candles and pink lotus flowers softly out of focus in the background. An Indian woman therapist in her late 20s with long, loose, wavy dark hair falling over one shoulder, wearing a fitted knee-length deep plum wrap dress with short sleeves, a deeper V-neckline edged in thin gold piping and a tied sash at the waist, leaning in over the table with her eyes lowered to her hands, calm and focused, lips relaxed, not smiling, framed from mid-thigh up, warms a dollop of rich white body cream between her palms just above the shoulders of an Indian man in his early 30s lying face down on the table, short neat dark hair, light stubble, eyes closed, relaxed, draped in a cream towel from the lower back down. The soft texture of the cream is visible, and a small brass jar of cream sits on the table edge. Subject centred with a little space on all sides, warm golden candlelight on skin, natural skin texture, real hands with five fingers, 50mm lens look, shallow depth of field, editorial luxury spa photography, deep plum shadows, soft gold highlights, film grain, premium Indian luxury spa campaign, calm and inviting, no text, no logos, no watermark.
```

### ritualOil — Oil Massage (4:3)
```
Horizontal 4:3 photograph inside a candlelit private spa room with deep plum velvet curtains, a massage table with cream linen and a plum runner, brass bowls, pillar candles and pink lotus flowers softly out of focus in the background. An Indian woman therapist in her late 20s with long, loose, wavy dark hair falling over one shoulder, wearing a fitted knee-length deep plum wrap dress with short sleeves, a deeper V-neckline edged in thin gold piping and a tied sash at the waist, leaning in over the table with her eyes lowered to her hands, calm and focused, lips relaxed, not smiling, framed from mid-thigh up, makes a long gliding stroke with both hands along the back of an Indian man in his early 30s lying face down on the table, short neat dark hair, light stubble, eyes closed, relaxed, draped in a cream towel from the lower back down. A glossy sheen of golden oil glistens on his back, and a glass oil bottle with a cork stands beside the candles. Subject centred with a little space on all sides, warm golden candlelight on skin, natural skin texture, real hands with five fingers, 50mm lens look, shallow depth of field, editorial luxury spa photography, deep plum shadows, soft gold highlights, film grain, premium Indian luxury spa campaign, calm and inviting, no text, no logos, no watermark.
```

### ritualHotOil — Hot Oil Massage (4:3)
```
Horizontal 4:3 photograph inside a candlelit private spa room with deep plum velvet curtains, a massage table with cream linen and a plum runner, brass bowls, pillar candles and pink lotus flowers softly out of focus in the background. An Indian woman therapist in her late 20s with long, loose, wavy dark hair falling over one shoulder, wearing a fitted knee-length deep plum wrap dress with short sleeves, a deeper V-neckline edged in thin gold piping and a tied sash at the waist, leaning in over the table with her eyes lowered to her hands, calm and focused, lips relaxed, not smiling, framed from mid-thigh up, pours a thin golden stream of warm oil from a small engraved brass jug onto the upper back of an Indian man in his early 30s lying face down on the table, short neat dark hair, light stubble, eyes closed, relaxed, draped in a cream towel from the lower back down. A faint wisp of steam rises, and candlelight glows through the oil. Subject centred with a little space on all sides, warm golden candlelight on skin, natural skin texture, real hands with five fingers, 50mm lens look, shallow depth of field, editorial luxury spa photography, deep plum shadows, soft gold highlights, film grain, premium Indian luxury spa campaign, calm and inviting, no text, no logos, no watermark.
```

### ritualDeep — Deep Tissue Massage (4:3)
```
Horizontal 4:3 photograph inside a candlelit private spa room with deep plum velvet curtains, a massage table with cream linen and a plum runner, brass bowls, pillar candles and pink lotus flowers softly out of focus in the background. An Indian woman therapist in her late 20s with long, loose, wavy dark hair falling over one shoulder, wearing a fitted knee-length deep plum wrap dress with short sleeves, a deeper V-neckline edged in thin gold piping and a tied sash at the waist, leaning in over the table with her eyes lowered to her hands, calm and focused, lips relaxed, not smiling, framed from mid-thigh up, slowly works her forearm into the shoulder blade of an Indian man in his early 30s lying face down on the table, short neat dark hair, light stubble, eyes closed, relaxed, draped in a cream towel from the lower back down, with firm, focused pressure. Slightly stronger side lighting shows muscle definition. Subject centred with a little space on all sides, warm golden candlelight on skin, natural skin texture, real hands with five fingers, 50mm lens look, shallow depth of field, editorial luxury spa photography, deep plum shadows, soft gold highlights, film grain, premium Indian luxury spa campaign, calm and inviting, no text, no logos, no watermark.
```

### ritualAroma — Aroma Massage (4:3)
```
Horizontal 4:3 photograph inside a candlelit private spa room with deep plum velvet curtains, a massage table with cream linen and a plum runner, brass bowls, pillar candles and pink lotus flowers softly out of focus in the background. An Indian woman therapist in her late 20s with long, loose, wavy dark hair falling over one shoulder, wearing a fitted knee-length deep plum wrap dress with short sleeves, a deeper V-neckline edged in thin gold piping and a tied sash at the waist, leaning in over the table with her eyes lowered to her hands, calm and focused, lips relaxed, not smiling, framed from mid-thigh up, holds a small amber essential-oil bottle near the face of an Indian man in his early 30s lying face down on the table, short neat dark hair, light stubble, eyes closed, relaxed, draped in a cream towel from the lower back down, so he can breathe in the scent. In the foreground is a brass tray of amber dropper bottles with lavender sprigs and rose petals, and a faint mist from a diffuser drifts through the candlelight. Subject centred with a little space on all sides, warm golden candlelight on skin, natural skin texture, real hands with five fingers, 50mm lens look, shallow depth of field, editorial luxury spa photography, deep plum shadows, soft gold highlights, film grain, premium Indian luxury spa campaign, calm and inviting, no text, no logos, no watermark.
```

### ritualFourHands — Signature Four-Hands (4:3)
```
Horizontal 4:3 photograph inside a candlelit private spa room with deep plum velvet curtains, a massage table with cream linen and a plum runner, brass bowls, pillar candles and pink lotus flowers softly out of focus in the background, with extra candles and pink lotus flowers around the table. Two Indian women therapists in their late 20s in identical fitted knee-length deep plum wrap dresses with short sleeves, a deeper V-neckline edged in thin gold piping and a tied sash at the waist, long loose wavy dark hair, both leaning in with eyes lowered to their hands, calm and focused, stand one on each side of the table and move in mirrored symmetry along the back of an Indian man in his early 30s lying face down on the table, short neat dark hair, light stubble, eyes closed, relaxed, draped in a cream towel from the lower back down, four hands in rhythm. Slightly elevated three-quarter angle, action kept in the centre of the frame because this image is shown wide, the most luxurious frame of the set, warm golden candlelight on skin, natural skin texture, real hands with five fingers, 50mm lens look, shallow depth of field, editorial luxury spa photography, deep plum shadows, soft gold highlights, film grain, premium Indian luxury spa campaign, calm and inviting, no text, no logos, no watermark.
```

### spaceReception — 4:5 (arched crop)
A calm spa reception desk in dark wood in front of a large golden Buddha mural with white chrysanthemums and candles, warm ambient light, empty, welcoming.
*(Or send a cleaned-up photo of your real reception. The Buddha mural photo you shared would work well, retouched.)*

### spaceLounge — 5:4 landscape
A waiting lounge with a dark grey sectional sofa, quilted cushions, a low glass coffee table with a water bottle and a brochure, cream wallpaper with green palm illustrations, soft daylight through sheer curtains.
*(Your real lounge photo with the Nysa wall logo fits here too.)*

### spaceCorridor — 3:4 portrait
A quiet spa corridor with wood-panelled treatment room partitions, framed art panels of candles, stones and Buddha, glossy cream floor tiles reflecting soft downlights, long perspective.

### spaceRoom — 4:5 (arched crop)
A private treatment room with a dark green leather massage table on a wooden base, a striped towel folded on top, a soft violet ambient glow, framed calm art on the wall.

### spaceDetail — The Details (1:1 square, shown as a circle)
```
Square 1:1 overhead still-life photograph, shot straight down, centred so it still works when cropped to a circle. On a dark wet slate surface: a neat stack of three glossy black basalt hot stones with water droplets at the centre, a rolled cream towel and a rolled deep plum towel tied with a thin gold ribbon, a small engraved brass bowl of golden massage oil, a pink lotus flower and a white frangipani, a lit tealight in a brass lotus-shaped holder, and a few scattered pink petals and jasmine buds near the edges. Warm golden candlelight from one side with soft shadows, rich deep plum and gold tones, nothing important in the corners, crisp detail, shallow depth of field at the edges, editorial luxury spa product photography, film grain, calm and premium, no text, no logos, no watermark.
```

### offer — 4:5
Rolled blush and cream towels tied with gold ribbon, a pink orchid, a glass bottle of massage oil with a cork, stacked stones and a candle, on a soft pink and gold background, gift-like feel, bright and airy compared to the others.

---

### Optional extras
- **og-image — 1200×630:** the hero scene, wider, with empty space on the left for the Nysa logo (for WhatsApp/Google link previews).
- **Logo — transparent PNG/SVG** of the lotus + "Nysa" mark, if you have the original file from your designer.
