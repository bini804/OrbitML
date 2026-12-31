# OrbitML

![Engine](https://img.shields.io/badge/JavaScript-Browser-126459) · [Run from a terminal](#run-from-a-terminal) · [Animated walkthrough](#local-walkthrough)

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

## Local walkthrough

![Animated walkthrough of OrbitML showing cluster assignments with synthetic data](./tour.gif)

[Open the second screenshot](./example.png)

### Run from a terminal

Use Git and Python 3.10 or newer. Python serves the static files on your computer. The calculations run in your browser. On Windows you can replace `python` with `py`.

```sh
git clone https://github.com/bini804/OrbitML.git
cd OrbitML
python -m http.server 8180 --bind 127.0.0.1
```

Visit [localhost on port 8180](http://127.0.0.1:8180/). Stop the server with Ctrl+C. With Node.js 20 or newer, run the tests from the same folder.

```sh
node --test test.cjs
```

### Architecture

```mermaid
flowchart LR
    A["Point coordinates"] --> B["K-means iterations"]
    B --> C["Cluster assignments"]
```

