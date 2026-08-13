import SceneManager from "./sceneManager.js";

import scene, { currentPath } from "./scenes/scene1.js";
import { animateCurrent } from "./animation.js";

const svg=document.querySelector("svg");

const manager=new SceneManager(svg);

await scene(manager);

// The arrow completes one loop in 6 seconds and repeats indefinitely.
animateCurrent(manager, "I1", currentPath, 6000);
