import "@angular/compiler";
import { Component, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { line, curveMonotoneX } from "d3-shape";
import { analyze } from "./core.js";
const points = signal([]),
  path = signal(""),
  channel = new BroadcastChannel("signal-demo-v1");
class Chart {
  path = path;
  points = points;
}
Component({
  selector: "signal-chart",
  standalone: true,
  template:
    '<svg viewBox="0 0 1000 250" role="img" aria-label="Shared series"><path [attr.d]="path()" stroke="currentColor" stroke-width="5" fill="none"/>@for (p of points();track $index) {<circle [attr.cx]="p[0]" [attr.cy]="p[1]" r="7" fill="white" stroke="var(--accent)" stroke-width="4"/>}</svg>',
})(Chart);
export function controls(el, run, load) {
  document.querySelector("main").innerHTML = "<signal-chart></signal-chart>";
  bootstrapApplication(Chart);
  el.innerHTML =
    "<label>Change last point <input type=range min=-25 max=35></label><button>Open second tab ↗</button>";
  el.querySelector("button").onclick = () =>
    window.open(location.href, "_blank", "noopener");
  el.querySelector("input").oninput = (e) => {
    const editor = document.querySelector("textarea");
    try {
      const { values } = analyze(JSON.parse(editor.value));
      values[values.length - 1] = Number(e.target.value);
      load(values);
      channel.postMessage(values);
    } catch {
      run();
    }
  };
  channel.onmessage = (e) => {
    if (e.data === "sync") {
      try {
        channel.postMessage(
          analyze(JSON.parse(document.querySelector("textarea").value)).values,
        );
      } catch {}
    } else load(e.data);
  };
  channel.postMessage("sync");
}
export function display(main, tools, result) {
  points.set(result.points);
  path.set(line().curve(curveMonotoneX)(result.points));
  tools.querySelector("input").value = result.values.at(-1);
  return (
    result.values.length +
    " points · low " +
    result.low +
    " · high " +
    result.high +
    " · last " +
    result.values.at(-1)
  );
}
export function send(result) {
  channel.postMessage(result.values);
}
