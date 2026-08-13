/**
 * A lightweight requestAnimationFrame timeline.
 * Each track receives progress from 0 to 1 on every animation frame.
 */
export default class Timeline {
    constructor(duration = 1000, { loop = false } = {}) {
        this.duration = duration;
        this.loop = loop;
        this.tracks = [];
        this.frameId = null;
        this.startTime = null;
    }

    addTrack(update) {
        this.tracks.push(update);
        return this;
    }

    play() {
        this.stop();
        this.startTime = null;

        const tick = now => {
            this.startTime ??= now;
            const elapsed = now - this.startTime;
            const progress = Math.min(elapsed / this.duration, 1);

            this.tracks.forEach(update => update(progress, elapsed));

            if (progress < 1) {
                this.frameId = requestAnimationFrame(tick);
            } else if (this.loop) {
                this.startTime = now;
                this.frameId = requestAnimationFrame(tick);
            } else {
                this.frameId = null;
            }
        };

        this.frameId = requestAnimationFrame(tick);
        return this;
    }

    stop() {
        if (this.frameId !== null) {
            cancelAnimationFrame(this.frameId);
            this.frameId = null;
        }
    }
}
