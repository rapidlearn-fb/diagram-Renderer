import Drawable from "../components/drawable.js";

/** A line with an arrowhead at its ending point. */
export default class Arrow extends Drawable {
    constructor(id, x1, y1, x2, y2, color = "black", width = 2, headSize = 12, angle = 0) {
        super(id, x1, y1, angle);
        this.x2 = x2;
        this.y2 = y2;
        this.color = color;
        this.width = width;
        this.headSize = headSize;
    }

    draw(svg) {
        const ns = "http://www.w3.org/2000/svg";
        this.group = document.createElementNS(ns, "g");
        this.group.style.opacity = 0;
        this.applyTransform();

        const shaft = document.createElementNS(ns, "line");
        shaft.setAttribute("x1", this.x);
        shaft.setAttribute("y1", this.y);
        shaft.setAttribute("x2", this.x2);
        shaft.setAttribute("y2", this.y2);
        shaft.setAttribute("stroke", this.color);
        shaft.setAttribute("stroke-width", this.width);

        const direction = Math.atan2(this.y2 - this.y, this.x2 - this.x);
        const left = direction + (Math.PI * 5 / 6);
        const right = direction - (Math.PI * 5 / 6);
        const points = [
            `${this.x2},${this.y2}`,
            `${this.x2 + this.headSize * Math.cos(left)},${this.y2 + this.headSize * Math.sin(left)}`,
            `${this.x2 + this.headSize * Math.cos(right)},${this.y2 + this.headSize * Math.sin(right)}`
        ].join(" ");

        const head = document.createElementNS(ns, "polygon");
        head.setAttribute("points", points);
        head.setAttribute("fill", this.color);

        this.group.append(shaft, head);
        svg.appendChild(this.group);
    }
}
