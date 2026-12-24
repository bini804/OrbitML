# OrbitML

**Machine learning** · Group points with K-means and watch their centers shift as you edit the dataset.

![Scatterplot of 15 points in three clusters with diamond markers for their centers](./preview.png)

**[Download app ZIP](https://github.com/bini804/OrbitML/archive/refs/heads/main.zip)** · [Full-size preview](./preview.png) · [Tests](./test.cjs)

Extract the ZIP and open `index.html` in a browser. The app runs offline.

> **Try it** — Tap the gap between two groups to add a point. Change the number of groups and compare the squared error.

## Using the app

Open index.html in a modern browser. All code, styling and examples are embedded. No installation or network required. Edit the sample, press Fit clusters, then export JSON for analysis. Load example resets browser state. Local storage is optional and may be disabled for local files.

## How it works

Farthest-first initialization starts at the first point. Lloyd iterations alternate nearest-center assignment and mean updates until stable or 100 rounds. Empty clusters retain their centers. SSE sums squared Euclidean distances in original coordinates. Display axes scale independently. Results can depend on point order. Change k and inspect exported iteration history.

## Verification

Run node test.cjs with Node 18+ from this directory. The test executes the actual application script using small DOM fixtures. The app accepts at most 500 nonempty lines and 50,000 characters.
