import Drawable from "../components/drawable.js";

/** A text label that can be shown, hidden, moved, rotated, and highlighted. */
export default class Text extends Drawable {
    constructor(id, x, y, text, fontSize = 18, color = "black", angle = 0) {
        super(id, x, y, angle);
        this.text = text;
        this.fontSize = fontSize;
        this.color = color;
    }

    draw(svg) {
        const ns = "http://www.w3.org/2000/svg";
        this.group = document.createElementNS(ns, "g");
        this.group.style.opacity = 0;
        this.applyTransform();

        const label = document.createElementNS(ns, "text");
        label.setAttribute("x", this.x);
        label.setAttribute("y", this.y);
        label.setAttribute("font-size", this.fontSize);
        label.setAttribute("fill", this.color);
        label.setAttribute("text-anchor", "middle");
        label.textContent = this.text;

        this.group.appendChild(label);
        svg.appendChild(this.group);
    }
}
