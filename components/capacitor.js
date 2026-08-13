import Drawable from "./drawable.js";

/** A two-plate capacitor. */
export default class Capacitor extends Drawable {
    constructor(id, x, y, angle = 0) {
        super(id, x, y, angle);
    }

    draw(svg) {
        const ns = "http://www.w3.org/2000/svg";
        this.group = document.createElementNS(ns, "g");
        this.group.style.opacity = 0;
        this.applyTransform();

        const makeLine = (x1, y1, x2, y2) => {
            const line = document.createElementNS(ns, "line");
            line.setAttribute("x1", x1);
            line.setAttribute("y1", y1);
            line.setAttribute("x2", x2);
            line.setAttribute("y2", y2);
            line.setAttribute("stroke", "black");
            line.setAttribute("stroke-width", 3);
            this.group.appendChild(line);
        };

        makeLine(this.x, this.y, this.x + 58, this.y);
        makeLine(this.x + 68, this.y - 30, this.x + 68, this.y + 30);
        makeLine(this.x + 88, this.y - 30, this.x + 88, this.y + 30);
        makeLine(this.x + 98, this.y, this.x + 150, this.y);

        svg.appendChild(this.group);
    }
}
