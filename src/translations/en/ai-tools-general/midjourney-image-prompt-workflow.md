---
translation: en
---

The following is a fictional scenario for illustration.

Narae displayed two thumbnails for a review channel side by side. One was cool blue and the other shimmering gold. Both looked appealing, but they did not look like consecutive episodes of the same channel. Instead of adding "more realistic" to the prompt, Narae began recording **which elements to retain** from the approved first image.

**In one sentence:** Keep the style reference and aspect ratio fixed while changing the subject so differences across a series are easier to assess.

## What makes a series look like the same channel?

One episode features a desk lamp; the next features a camera. Even with different subjects, thumbnails can read as a series at small sizes if both leave space for a title on the left and lighting comes from the same direction. Conversely, two navy images may not work together if one has no space for its title.

Record **style** as color, lighting character and texture; **composition** as object and title placement; and **aspect ratio** as the publishing format. Mixing these makes it difficult to identify which condition to correct.

## Record three fixed conditions from the first image

Narae chose a navy background, soft side lighting and space for a title on the left. The [official Midjourney style reference guide](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference) explains how style references guide visual impressions such as color and texture. Specify subject placement and aspect ratio separately, then inspect the result.

<figure class="editorial-figure" data-editorial-figure>
<svg viewBox="0 0 420 158" role="img" aria-label="A desk lamp and camera occupy the right side of two thumbnails. The left title space and light direction remain the same."><path class="editorial-rule" d="M8 115V13h190v102z M222 115V13h190v102z M88 13v102 M302 13v102" stroke-dasharray="3 4"/><path class="editorial-accent" fill="none" d="m163 23 23 21m-23-7 23 21m191-35 23 21m-23-7 23 21"/><path class="editorial-ink" d="M117 68h48l-9-22h-30z M141 68v28m-19 0h38 M334 70h48v26h-48z m7 0v-7h13v7 m-6 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0"/><text class="editorial-note" font-size="13" x="17" y="40">Title space</text><text class="editorial-note" font-size="13" x="231" y="40">Title space</text><text x="8" y="146" font-size="15">Desk lamp</text><text x="222" y="146" font-size="15">Camera</text></svg>
<figcaption>The dashed area on the left is reserved for a title. Compare title space and light direction even when the subject changes.</figcaption>
</figure>

## Generate different subjects with the same settings

1. Select one reference image you have permission to use. Check the style reference slot in the web interface or the corresponding option when using an image URL.
2. Fix the thumbnail aspect ratio and title space.
3. Change only the product name and compare the two images at small sizes. If color, light direction or space differs, correct one variable at a time.

> Desk lamp on the right, open space for a title on the left, soft side light, dark navy background, no text. [Use the same style reference and 16:9 aspect ratio.]

Adding text in an editor rather than baking it into the generated image makes consistent positioning and legibility easier. Even with the same seed, changes in model, settings or inputs can change outputs. Check the rights to use the reference before delivering the work.

After reducing both thumbnails, Narae chose the version without the gold cast. The approved reference and composition conditions were saved for comparison in the next episode.

## Compare a desk lamp and a camera

1. Generate a desk lamp at the chosen aspect ratio. Mark the title area on the left and check that the object fits on the right. Use this image as the baseline.
2. Keep the reference, ratio and title placement; change only the subject to a camera. Reduce both images to the same size and place them side by side.
3. Add the actual title on the left. If the lens overlaps the text, clarify only its position. If only color temperature changed, do not also change the composition.

A seed relates to the starting point of generation. It can be recorded for comparisons under the same settings, but it does not specify the reference's colors, textures or title space. Record **reference image, aspect ratio and the exact changed wording** to explain later revisions. Apply the same comparison principle to other work using [prompt and context topics (Korean)](/blog/topics/prompting/).

## Further reading

- [Prompt and context topics (Korean)](/blog/topics/prompting/)
- [Creating an opening shot with Runway](/en/blog/ai-tools-general/runway-gen-video-overview/)
- [Tools and reviews (Korean)](/blog/topics/tools/)
