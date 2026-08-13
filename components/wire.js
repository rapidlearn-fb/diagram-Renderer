import Drawable from "./drawable.js";

/** A straight electrical wire. Any valid CSS/SVG color can be used. */
export default class Wire extends Drawable {
    /**
     * @param {string} id Unique identifier for SceneManager.
     * @param {number} x1 Start x-coordinate.
     * @param {number} y1 Start y-coordinate.
     * @param {number} x2 End x-coordinate.
     * @param {number} y2 End y-coordinate.
     * @param {string} color Wire color, such as "black", "blue", or "#ff6600".
     * @param {number} width Stroke width in SVG pixels.
     * @param {number} angle Rotation in degrees around the starting point.
     */
    constructor(id, x1, y1, x2, y2, color = "black", width = 2, angle = 0) {
        super(id, x1, y1, angle);
        this.x2 = x2;
        this.y2 = y2;
        this.color = color;
        this.width = width;
    }

    draw(svg) {
        const ns = "http://www.w3.org/2000/svg";
        this.group = document.createElementNS(ns, "g");
        this.group.style.opacity = 0;
        this.applyTransform();

        const wire = document.createElementNS(ns, "line");
        wire.setAttribute("x1", this.x);
        wire.setAttribute("y1", this.y);
        wire.setAttribute("x2", this.x2);
        wire.setAttribute("y2", this.y2);
        wire.setAttribute("stroke", this.color);
        wire.setAttribute("stroke-width", this.width);
        wire.setAttribute("stroke-linecap", "round");

        this.group.appendChild(wire);
        svg.appendChild(this.group);
    }
}
