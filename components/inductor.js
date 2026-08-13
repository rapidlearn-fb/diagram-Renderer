import Drawable from "./drawable.js";

/** A four-loop inductor. */
export default class Inductor extends Drawable {
    constructor(id, x, y, angle = 0) {
        super(id, x, y, angle);
    }

    draw(svg) {
        const ns = "http://www.w3.org/2000/svg";
        this.group = document.createElementNS(ns, "g");
        this.group.style.opacity = 0;
        this.applyTransform();

        const leftLead = document.createElementNS(ns, "line");
        leftLead.setAttribute("x1", this.x);
        leftLead.setAttribute("y1", this.y);
        leftLead.setAttribute("x2", this.x + 30);
        leftLead.setAttribute("y2", this.y);
        leftLead.setAttribute("stroke", "black");
        leftLead.setAttribute("stroke-width", 3);

        const coils = document.createElementNS(ns, "path");
        coils.setAttribute(
            "d",
            `M ${this.x + 30} ${this.y}
             C ${this.x + 30} ${this.y - 24}, ${this.x + 50} ${this.y - 24}, ${this.x + 50} ${this.y}
             C ${this.x + 50} ${this.y - 24}, ${this.x + 70} ${this.y - 24}, ${this.x + 70} ${this.y}
             C ${this.x + 70} ${this.y - 24}, ${this.x + 90} ${this.y - 24}, ${this.x + 90} ${this.y}
             C ${this.x + 90} ${this.y - 24}, ${this.x + 110} ${this.y - 24}, ${this.x + 110} ${this.y}`
        );
        coils.setAttribute("fill", "none");
        coils.setAttribute("stroke", "black");
        coils.setAttribute("stroke-width", 3);

        const rightLead = document.createElementNS(ns, "line");
        rightLead.setAttribute("x1", this.x + 110);
        rightLead.setAttribute("y1", this.y);
        rightLead.setAttribute("x2", this.x + 150);
        rightLead.setAttribute("y2", this.y);
        rightLead.setAttribute("stroke", "black");
        rightLead.setAttribute("stroke-width", 3);

        this.group.append(leftLead, coils, rightLead);
        svg.appendChild(this.group);
    }
}
