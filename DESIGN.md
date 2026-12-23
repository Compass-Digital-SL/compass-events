# Compass Events design: MOMENTUM

**Subject.** An event management and production company concept for Sri Lanka. **Audience.** Companies, brands and private customers with an event to plan. **The site's job.** Get a useful enquiry started.

## Idea

Momentum is shown in the type. Archivo has a width axis, so a headline starts condensed and gathers width until the last line runs at full stretch. Every main heading follows the same rule (`Title.astro`: `slow`, then `fast`), and the hero does it over three lines.

The second source is the show itself: running orders, call sheets, cues and stage light. These devices always carry information.

- **Now / next strip** under the homepage header names the section on screen and the one after it.
- **Service board** draws each service as a bar across the four planning stages.
- **Stage drawing** switches seven production layers on and off.
- **Show day** is ordered by clock time.
- **Call sheet** beside the enquiry form fills in while you type.

## Shape

One angle, 11 degrees off vertical: a stage light seen from the side. It cuts the logo, hero photograph, buttons, bars and reveal transitions. There are no rounded corners and no shadows.

## Colour

| Token | Value | Use |
|---|---|---|
| Midnight | `#11131B` | Hero, production, footer, text |
| Deep plum | `#30233F` | Services, show day |
| Electric violet | `#8057E8` | Open stage, secondary actions, large type on light |
| Vivid coral | `#FF6659` | Primary action, closing section, live cues |
| Warm white | `#F7F5F1` | Main ground |
| Soft lavender | `#DCD4ED` | Process, questions, quiet panels |

Coral carries midnight text only. Violet on warm white is 4.3:1, so small violet text uses `#6A3FD6`. Coral is never small text on a light ground.

## Type

- **Archivo Variable** (weight and width), uppercase, 62% to 125% width: headings, times, numbers.
- **Schibsted Grotesk Variable**: everything people read or fill in. It was drawn for news, which suits the editorial side.

Numbers appear only where order matters: the four planning stages, clock times and running orders.

## Motion

Headings widen once as they arrive. A cover slides off large photographs. The stage builds itself the first time it is seen. Everything is still when `prefers-reduced-motion` is set, and nothing is hidden without JavaScript.

Do not clip an image to zero to reveal it: Chrome then treats it as off screen and lazy loading never starts.

## Photographs

Real events with visible light, crowds or crew. Always described as illustrative, never as Compass Events work. Avoid readable company logos. Credits live in `src/data/credits.json` and at `/credits`.

## Copy

Plain, short and specific. No invented clients, numbers, awards, venues or equipment. Unknown facts are shown as "To be added".
