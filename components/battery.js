import Drawable from "./drawable.js";

/** A single-cell battery: the longer plate is the positive terminal. */
export default class Battery extends Drawable {
    constructor(id, x, y, angle = 0) {
        super(id, x, y, angle);
    }

    draw(svg) {
        const ns = "http://www.w3.org/2000/svg";
        this.group = document.createElementNS(ns, "g");
        this.group.style.opacity = 0;
        this.applyTransform();

        const makeLine = (x1, y1, x2, y2, width = 3) => {
            const line = document.createElementNS(ns, "line");
            line.setAttribute("x1", x1);
            line.setAttribute("y1", y1);
            line.setAttribute("x2", x2);
            line.setAttribute("y2", y2);
            line.setAttribute("stroke", "black");
            line.setAttribute("stroke-width", width);
            this.group.appendChild(line);
        };

        makeLine(this.x, this.y, this.x + 55, this.y);
        makeLine(this.x + 55, this.y - 28, this.x + 55, this.y + 28);
        makeLine(this.x + 70, this.y - 16, this.x + 70, this.y + 16);
        makeLine(this.x + 70, this.y, this.x + 140, this.y);

        svg.appendChild(this.group);
    }
}
