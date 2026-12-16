# Forever, With You — ASCII Edition

Five animated chapters: love letter, mended heart, diamond ring, virtual embrace, and the original personal portrait. All five are drawn with the same live canvas ASCII renderer, rather than ordinary icons or static artwork.

## Run
Extract the ZIP. Open the `forever-ascii` folder in VS Code, right-click `index.html`, and choose **Open with Live Server**. You may also double-click index.html in a regular local browser. No npm, Node.js, external assets, or internet connection required. The standalone HTML includes the entire project.

## Files
- `index.html`: story messages, buttons, and page layout.
- `style.css`: responsive layout and cinematic text treatment.
- `story.js`: navigation, proposal responses, hug interaction, and finale controls.
- `scene-art.js`: embedded shaded source artwork for the first four scenes. The images are sampled by the renderer and displayed as animated characters, not as ordinary images.
- `animated-ascii.js`: original MIT-licensed ASCII engine adapted to switch between scenes and animate the heart, ring and hug.
- `my-portrait.js`: original embedded personal photo and eye/face settings, unchanged from the previous version.
- `portrait.js`: default portrait settings.
- `LICENSE`: original MIT license.

Move the pointer or tap on the artwork to create ripples. R replays the current reveal, S saves the canvas as PNG. On the final portrait, C calibrates eyes/chin, D toggles calibration outlines, and T toggles the original dark/paper theme. The hug button brings the figures closer. Start over returns to the first chapter. No music included.

Privacy: the photo is embedded and can be extracted by anyone who receives the project. Do not publish publicly without the person's permission.

Adapted from the Animated ASCII Portrait project (@aiwithaarzoo), MIT license.
