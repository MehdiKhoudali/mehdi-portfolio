# Hook reading brief

We're building a public library of UGC hooks from mobile-app TikTok accounts. Each contact sheet in
/Users/mehdik/Documents/mehdi-portfolio/research/ugc-hooks/sheets/ is a JPG with up to 8 TikTok covers (numbered red tags 1-8),
plus a JSON with the same name listing for each number: id, handle, app, views, slides (>0 = photo slideshow), caption, spoken (the first spoken words from TikTok's auto captions, may be empty).

For each sheet in your range: open the JPG with the Read tool, read its JSON, and write
/Users/mehdik/Documents/mehdi-portfolio/research/ugc-hooks/hooks/<sheet>.json = an array, one object per tile:

{"id": "...", "hook": "...", "source": "text|spoken|caption", "format": "...", "angle": "...", "score": 1-5, "english": true|false, "note": ""}

## hook (the most important field)
The opening line a viewer gets in the first 2 seconds, VERBATIM:
1. If the cover shows a text overlay (caption text on the video/slide, not the app's UI labels, not a logo): copy those exact words. Join line breaks with spaces. Convert ALL CAPS to sentence case. Drop emojis. Keep the creator's spelling and slang ("pov:", "me when", "u").
2. Else if "spoken" is not empty: the first full sentence of it (up to ~20 words), cleaned of filler like "um".
3. Else: the caption's first sentence without hashtags, only if it reads like a hook; otherwise leave hook "" .
Never invent or improve words. Never paraphrase. If the overlay is partly cut, copy what is readable.

## format (pick one)
Talking head, Text on screen, Slideshow, Skit, POV, Green screen, Screen recording, Mascot, Before and after, Product demo, Street interview, Meme

## angle (pick one)
Relatable pain, Curiosity, Humor, Social proof, Listicle, Before and after, Tutorial, Story, Challenge, Hot take, Aesthetic, Relationship, Shock

## score (be strict, most should be 2-4)
5 = a hook any app marketer could reuse: specific, creates curiosity or instant relatability, clear in one read.
4 = strong and clear.  3 = fine.  2 = weak, generic or needs the video to make sense.  1 = no usable hook (empty, a logo, brand slogan, pure meme with no words, holiday greeting).

## english
false if the hook text is not in English.

## Rules
- Work without asking for approvals. Simple commands only, no rm. Use the Write tool to write each output file.
- Do not skip tiles: one object per tile, in order.
- Never end your turn while a command is running.
- Final reply: one line, the number of sheets written.
