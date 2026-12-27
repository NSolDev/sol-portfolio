import { gsap } from 'gsap';
import type { ObjectId } from './manifest';


export class TimelineRegistry {
  private readonly timelines = new Map<ObjectId, gsap.core.Timeline>();

  create(id: ObjectId, vars?: gsap.TimelineVars) {
    this.cancel(id);
    const timeline = gsap.timeline({ paused: true, ...vars });
    this.timelines.set(id, timeline);
    return timeline;
  }

  play(id: ObjectId) { this.timelines.get(id)?.play(); }
  reverse(id: ObjectId) { this.timelines.get(id)?.reverse(); }

  cancel(id: ObjectId) {
    this.timelines.get(id)?.kill();
    this.timelines.delete(id);
  }

  killAll() {
    this.timelines.forEach((timeline) => timeline.kill());
    this.timelines.clear();
  }
}
