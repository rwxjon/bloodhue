# Places to see the palette in use

A real room and a printed poster, made for Bloodhue from these pictures. All of them are published under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). License and author were checked on the page of each one on 2026-12-31. CC0 does not require attribution, but Bloodhue always names the author: under the picture and in the About panel.

| Used for | Picture | Author | Source |
|---|---|---|---|
| Room | Provence Studio, a 360° photo | Sergej Majboroda | https://polyhaven.com/a/provence_studio |
| Wall of the poster | Lebombo, a 360° photo | Greg Zaal | https://polyhaven.com/a/lebombo |
| Picture on the poster | A staircase from above | Estelle Henrion | https://wordpress.org/photos/photo/5866733762/ |

The poster is set in [Archivo](https://github.com/Omnibus-Type/Archivo), under the OFL 1.1 license. Its exhibition is made up.

## The files

| File | Size | Parts, in order |
|---|---|---|
| `room.scene` | 1600 × 1067 | Wall, sofa, rug, armchair, low chair, lamp |
| `poster.scene` | 1600 × 1067 | Background, title, steps, handrail, shadows |
| `room-small.scene` | 300 × 200 | The same as the room |

Each one is three WebP pictures, one after another in the same file:

1. The picture with everything that can be painted in white, so that all it has left is its light. The room is a view taken from the 360° photo, and besides the framing and the exposure this is its only change: the furniture, the light and the shadows are those of the photo. White gives back 56% of the light, in linear RGB (`WHITE` in `core/scene.blood`).
2. How much of each pixel belongs to the first three parts, in red, green and blue. It has no loss, and 16 levels.
3. The same for the other three parts. Those that a place does not have are black.

`core/scene.blood` reads them and paints them. To change one, keep the order of its parts, which `ui/in_use_text.blood` names, and its proportions, which are in `site/assets/bloodhue.css`: a test checks both.
