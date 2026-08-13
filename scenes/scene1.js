import renderDiagram from "../renderer.js";

// This object describes the circuit. Add or edit data here instead of writing
// imports and scene.add(...) calls for every individual symbol.
const circuit = {
    components: [
        { type: "battery", id: "B1", x: 100, y: 300 },
        { type: "resistor", id: "R1", x: 400, y: 300, angle: 0 },
        { type: "resistor", id: "R2", x: 400, y: 300, angle: 90,scale:0.68 },
        { type: "text", id: "B1-label", x: 175, y: 250, text: "5V" },
        { type: "text", id: "R1-label", x: 475, y: 260, text: "3k", latex: "\\omega" },
        { type: "text", id: "B1-plus", x: 145, y: 255, text: "+", fontSize: 22 },
        { type: "text", id: "B1-minus", x: 200, y: 255, text: "−", fontSize: 22 }
    ],

    wires: [
        { id: "W1", x1: 240, y1: 300, x2: 400, y2: 300 },
        { id: "W2", x1: 550, y1: 300, x2: 550, y2: 400 },
        { id: "W3", x1: 550, y1: 400, x2: 100, y2: 400 },
        { id: "W4", x1: 100, y1: 400, x2: 100, y2: 300 }
    ],

    arrows: [
        { id: "I1", x1: 285, y1: 300, x2: 250, y2: 300, color: "red", width: 3 }
    ],

    equations: [
        { id: "eq-ohm", x: 125, y: 150, latex: "I = \\frac{V}{R}" }
    ]
};

// Points followed by the base of the animated arrow, clockwise around the loop.
export const currentPath = [
    { x: 520, y: 300 },
    { x: 120, y: 300 },
    { x: 120, y: 400 },
    { x: 530, y: 400 },
    { x: 530, y: 300 }
];

export default async function scene1(scene) {
    await renderDiagram(scene, circuit);
}
