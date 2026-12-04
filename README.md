# Frog Pond

Frog Pond is a local study game for the ECEN 3593 Computer Organization final. It includes notes across the semester, original multiple-choice quizzes, worked practice problems, and flashcards. The final-priority sets include the post-midterm emphasis stated in the course slides, the early cache topics identified from the lecture sequence, and the pipeline basics that support later lectures.

## Start locally

Use Node.js 20 or later. From this repository, run:

```sh
npm start
```

Open [Frog Pond](http://127.0.0.1:4173). Use `PORT=4174 npm start` to choose a different port.

The server reads the original PDFs from `~/Desktop/Org_Slides`. To point it at a different folder, run `SLIDES_DIR="/path/to/lecture PDFs" npm start`. The study activities work independently of the original files.

## How progress works

- Earn 8 lily coins per new correct quiz answer, 12 per worked problem you solve, and 4 per flashcard you recall.
- Earn 40 study coins in a day for a 15-coin bonus. Correct missed quiz questions to clear them from your review queue.
- Spend coins on treats and clothes. Feed and dress your frog, collect keepsakes on walks, and unlock the Leapfrog memory game at 30 lifetime study coins.
- Progress, your frog's name, and your wardrobe are saved in the current browser. Open the same URL and port to return to the same save.

## Artwork

The [twilight pond illustration](assets/twilight-pond.jpg) was created for this project with built-in ImageGen. The brief asked for a hand-painted 16-bit pixel-art twilight pond with a single round chartreuse frog, rosy cheeks, a lily pad, pink water lilies, fireflies, and violet reflections. The left side was kept dark for text, with the frog and foliage on the right and no text or border in the image.

The ImageGen edit uses the open left eye as the reference for opening the right eye and preserves the original frog, lily pad, and pond composition. The eye edit used built-in ImageGen to open the right eye to match the left while keeping the same frog, position, and pond composition.

The breathing animation uses an ImageGen edit that removes the frog from the stationary pond background. The petting animation uses a separate ImageGen edit that closes both eyes in place. Feeding uses two ImageGen frames with puffed cheeks and alternating open and closed mouths.

## Typefaces

- [Cutie Patootie](https://www.fontspace.com/cutie-patootie-font-f16253) by [Vanessa Bays (ByTheButterfly)](https://www.fontspace.com/bythebutterfly) is free for personal use. The local copy comes from the [author’s DaFont listing](https://www.dafont.com/cutie-patootie.font).
- [Pangolin](https://fonts.google.com/specimen/Pangolin) is included under the [SIL Open Font License](assets/Pangolin-OFL.txt).
