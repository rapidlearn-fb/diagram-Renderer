import Drawable from "../components/drawable.js";

/** A LaTeX equation rendered as SVG by MathJax. */
export default class Latex extends Drawable {
    constructor(id, x, y, latex, angle = 0) {
        super(id, x, y, angle);
        this.latex = latex;
    }

    async draw(svg) {
        
        if (!window.MathJax?.tex2svgPromise) {
            throw new Error("MathJax is not loaded. Check the MathJax script in index.html.");
        }

        this.group = document.createElementNS("http://www.w3.org/2000/svg", "g");
        this.group.style.opacity = 0;

        // Fully reset between renders
        window.MathJax.texReset([0]); // resets equation numbering + cache

        // Render TeX to SVG container
        const output = await window.MathJax.tex2svgPromise(this.latex, {
            display: false,
            em: 18,
            ex: 9,
            containerWidth: 100000
        });

        // 1. Ensure MathJax's glyph definitions (<defs>) exist in your main SVG
        /* const mathDefs = output.querySelector("defs") || document.querySelector("svg#mjx-svg-global-defs defs");
        if (mathDefs) {
            let svgDefs = svg.querySelector("defs");
            if (!svgDefs) {
                svgDefs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
                svg.insertBefore(svgDefs, svg.firstChild);
            }
            // Copy any missing glyph paths into the main SVG's <defs>
            for (const child of mathDefs.children) {
                if (!svgDefs.querySelector(`#${child.id}`)) {
                    svgDefs.appendChild(child.cloneNode(true));
                }
            }
        }
            */

        const mathSvg = output.querySelector("svg");
        if (!mathSvg) {
            throw new Error(`Failed to generate SVG for LaTeX: ${this.latex}`);
        }
        // 👇 ADD THESE LINES HERE — before anything else touches mathSvg
        console.log("LATEX:", this.latex);
        console.log("width attr:", mathSvg.getAttribute("width"));
        console.log("height attr:", mathSvg.getAttribute("height"));
        console.log("viewBox:", mathSvg.getAttribute("viewBox"));
        console.log("outerHTML:", mathSvg.outerHTML);


        // 2. Convert ex dimensions to SVG units
        const exToPixels = val => (val && val.endsWith("ex")) ? parseFloat(val) * 9 : parseFloat(val || 0);
        const w = exToPixels(mathSvg.getAttribute("width"));
        const h = exToPixels(mathSvg.getAttribute("height"));

        // 3. Position group using translate
        this.group.setAttribute("transform", `translate(${this.x}, ${this.y}) rotate(${this.angle})`);

        if (w) mathSvg.setAttribute("width", w);
        if (h) mathSvg.setAttribute("height", h);
        mathSvg.setAttribute("overflow", "visible");

        // 4. Adopt and append
        const importedSvg = document.adoptNode(mathSvg);
        this.group.appendChild(importedSvg);
        svg.appendChild(this.group);

        // Fade in
        this.group.style.opacity = 1;
    }
}