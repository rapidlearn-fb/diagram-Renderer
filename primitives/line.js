import Drawable from "../components/drawable.js";

/** A straight SVG line that can be managed by SceneManager. */
export default class Line extends Drawable {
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

        const line = document.createElementNS(ns, "line");
        line.setAttribute("x1", this.x);
        line.setAttribute("y1", this.y);
        line.setAttribute("x2", this.x2);
        line.setAttribute("y2", this.y2);
        line.setAttribute("stroke", this.color);
        line.setAttribute("stroke-width", this.width);

        this.group.appendChild(line);
        svg.appendChild(this.group);
    }
}
