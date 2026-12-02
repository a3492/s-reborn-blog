---
translation: en
---

The following is a fictional scenario for illustration.

After rain canceled a shoot, Yun tried to create an opening shot of a wet street in Runway. Streetlights appeared, but the camera position kept changing. When the draft was placed next to the previous shot on the editing timeline, the two did not look like the same street. Instead of lengthening the prompt, Yun selected **one starting frame** from the storyboard.

**In one sentence:** In image-to-video generation, establish composition with the first frame and describe what moves and how in the prompt.

<figure class="editorial-figure" data-editorial-figure>
<svg viewBox="0 0 420 164" role="img" aria-label="The same street before and after the camera moves forward. The vanishing point remains and the right streetlight grows larger."><path class="editorial-rule" d="M8 116V16h190v100z M222 116V16h190v100z M8 111l93-56 97 56 M222 111l93-56 97 56"/><path class="editorial-ink" d="M157 97V51h-15 M377 112V37h-26"/><path class="editorial-rule" stroke-dasharray="3 4" d="M8 55h190 M222 55h190"/><path class="editorial-accent" fill="none" d="M97 55h8m-4-4v8 M311 55h8m-4-4v8"/><text x="8" y="147" font-size="15">First frame</text><text x="222" y="147" font-size="15">After moving forward</text></svg>
<figcaption>The crosses mark the road's vanishing point. Moving in this direction can make a nearby streetlight larger. If it suddenly tilts or disappears, inspect the intermediate frames.</figcaption>
</figure>

## Separate what the image establishes from what changes in the video

The first frame is the image visible when the video begins. If the storyboard establishes the road direction and streetlight positions, the motion request need not repeatedly describe the background. Start by specifying **what moves, in which direction and how quickly**.

Falling rain and an approaching camera are different changes. With a stationary camera, the streetlight provides a fixed reference for observing the rain. When the camera advances, a nearby streetlight may grow larger or move toward the edge of the frame. Distinguish that expected perspective change from a streetlight suddenly tilting or disappearing.

## Specify the first frame and movement separately

The first frame placed the streetlight on the right and the vanishing point in the center. In the first draft, only the rain moved; the second added forward camera motion. The [official Runway image-to-video prompting guide](https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide) gives examples of establishing composition and lighting with an image and describing camera, subject and environmental movement with text.

| Draft | Motion prompt | What to compare |
| --- | --- | --- |
| A | Light rain falls. The camera remains still. | Rain movement and streetlight position |
| B | Light rain falls. The camera slowly moves forward. | Start of forward motion and continuity with the previous shot |

## Compare short drafts and decide during editing

1. Select an input image you have permission to use and mark the beginning and end in the storyboard.
2. Confirm supported duration, aspect ratio and generation options before running the chosen model. Compare short drafts first where possible.
3. Pause to check for changes in the background or object shapes across frames. Move only usable shots to the timeline and check continuity of color and sound.

Yun liked the forward-moving draft on its own but chose the stationary camera after joining it to the previous shot. Once the whole video became the criterion, selecting a draft became easier.

## Review both drafts on the editing timeline

Start A and B with the same input image, aspect ratio and duration. In A, only rain moves. In B, add forward camera motion to the same rainfall. Record exactly which part of the prompt changed. Outputs may differ even under identical conditions, so treat this pair as candidates for shot selection.

1. **Beginning:** Attach each draft to the end of the previous shot. Check whether the streetlight and road direction remain continuous across the cut.
2. **Middle:** Pause and compare outlines that should remain stable, such as streetlights, the road surface and signs. If obvious distortion appears, reduce the movement at that point and compare again.
3. **End:** Compare direction and speed with the next shot's first frame. Even if forward motion looks appealing, poor continuity is a reason to choose the stationary draft.

This is not a contest to write longer prompts. It is an exercise in changing one condition and selecting the shot that works on the timeline.

## Further reading

- [Matching thumbnail styles with Midjourney](/en/blog/ai-tools-general/midjourney-image-prompt-workflow/)
- [Comparing ad hook variations with Higgsfield](/en/blog/ai-tools-general/higgsfield-ai-creative-suite/)
- [Tools and reviews (Korean)](/blog/topics/tools/)
