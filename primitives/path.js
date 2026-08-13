import Drawable from "../components/drawable.js";

/** A custom SVG path. The x/y values define the rotation point. */
export default class Path extends Drawable {
    constructor(id, x, y, d, color = "black", width = 2, fill = "none", angle = 0) {
        super(id, x, y, angle);
        this.d = d;
        this.color = color;
        this.width = width;
        this.fill = fill;
    }

    draw(svg) {
        const ns = "http://www.w3.org/2000/svg";
        this.group = document.createElementNS(ns, "g");
        this.group.style.opacity = 0;
        this.applyTransform();

        const path = document.createElementNS(ns, "path");
        path.setAttribute("d", this.d);
        path.setAttribute("stroke", this.color);
        path.setAttribute("stroke-width", this.width);
        path.setAttribute("fill", this.fill);

        this.group.appendChild(path);
        svg.appendChild(this.group);
    }
}
