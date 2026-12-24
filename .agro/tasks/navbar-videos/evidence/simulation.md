# Navbar layout simulation

This evidence is a simulation on the live page `https://mifune.dev`. It is not a build of this branch. A script copied the GitHub item in the page DOM, changed the copy to the YouTube icon and the label "Videos", and put the copy before GitHub. The height was 720 pixels, in the dark theme.

| Width | Navbar height before / after | Rows | Free space before / after | Overflow of the bar | Overflow of the page |
| --- | --- | --- | --- | --- | --- |
| 1024 | 64 / 64 | 1 | 285 / 173 | 0 | 0 |
| 1280 | 64 / 64 | 1 | 499 / 381 | 0 | 0 |
| 1440 | 64 / 64 | 1 | 499 / 381 | 0 | 0 |

All values except the rows are in pixels. Free space is the distance between the logo and the menu.
