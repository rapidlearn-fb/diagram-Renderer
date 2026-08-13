import Drawable from "./drawable.js";

/** An AC voltage source: a circle containing a sine wave. */
export default class AcSource extends Drawable {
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

        makeLine(this.x, this.y, this.x + 45, this.y);
        makeLine(this.x + 105, this.y, this.x + 150, this.y);

        const circle = document.createElementNS(ns, "circle");
        circle.setAttribute("cx", this.x + 75);
        circle.setAttribute("cy", this.y);
        circle.setAttribute("r", 30);
        circle.setAttribute("fill", "none");
        circle.setAttribute("stroke", "black");
        circle.setAttribute("stroke-width", 3);

        const sine = document.createElementNS(ns, "path");
        sine.setAttribute(
            "d",
            `M ${this.x + 53} ${this.y}
             C ${this.x + 59} ${this.y - 18}, ${this.x + 69} ${this.y - 18}, ${this.x + 75} ${this.y}
             C ${this.x + 81} ${this.y + 18}, ${this.x + 91} ${this.y + 18}, ${this.x + 97} ${this.y}`
        );
        sine.setAttribute("fill", "none");
        sine.setAttribute("stroke", "black");
        sine.setAttribute("stroke-width", 3);

        this.group.append(circle, sine);
        svg.appendChild(this.group);
    }
}
