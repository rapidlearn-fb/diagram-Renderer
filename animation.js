import Timeline from "./timeline.js";

/**
 * Move an Arrow continuously through a closed circuit path.
 * It turns automatically at every corner to show current direction.
 */
export function animateCurrent(manager, arrowId, path, duration = 6000) {
    const arrow = manager.objects[arrowId];

    if (!arrow) {
        throw new Error(`Cannot animate current: arrow "${arrowId}" was not found.`);
    }

    if (path.length < 2) {
        throw new Error("Current animation needs at least two path points.");
    }

    const originX = arrow.x;
    const originY = arrow.y;
    const closedPath = [...path, path[0]];
    const segments = [];
    let totalLength = 0;

    for (let index = 0; index < closedPath.length - 1; index += 1) {
        const start = closedPath[index];
        const end = closedPath[index + 1];
        const length = Math.hypot(end.x - start.x, end.y - start.y);
        segments.push({ start, end, length });
        totalLength += length;
    }

    const timeline = new Timeline(duration, { loop: true });

    timeline.addTrack(progress => {
        let remainingDistance = progress * totalLength;
        let segment = segments[segments.length - 1];

        for (const candidate of segments) {
            if (remainingDistance <= candidate.length) {
                segment = candidate;
                break;
            }
            remainingDistance -= candidate.length;
        }

        const segmentProgress = segment.length === 0 ? 0 : remainingDistance / segment.length;
        const x = segment.start.x + (segment.end.x - segment.start.x) * segmentProgress;
        const y = segment.start.y + (segment.end.y - segment.start.y) * segmentProgress;
        const dx = segment.end.x - segment.start.x;
        const dy = segment.end.y - segment.start.y;

        // Arrow's default orientation points left, so correct its angle here.
        arrow.angle = (Math.atan2(dy, dx) * 180 / Math.PI) - 180;
        arrow.move(x - originX, y - originY);
    });

    return timeline.play();
}
