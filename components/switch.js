import Drawable from "./drawable.js";

/** An open single-pole switch. */
export default class Switch extends Drawable {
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
        makeLine(this.x + 45, this.y, this.x + 92, this.y - 24); // Open lever
        makeLine(this.x + 105, this.y, this.x + 150, this.y);

        [this.x + 45, this.x + 105].forEach(cx => {
            const contact = document.createElementNS(ns, "circle");
            contact.setAttribute("cx", cx);
            contact.setAttribute("cy", this.y);
            contact.setAttribute("r", 4);
            contact.setAttribute("fill", "black");
            this.group.appendChild(contact);
        });

        svg.appendChild(this.group);
    }
}
