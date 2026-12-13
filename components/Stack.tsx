import TracePrint from "./TracePrint";
import { STACK_TRACE, TOOLBOX } from "@/lib/data";

// One claim: every layer of a request, built end to end. The lists are
// hand-written in lib/data.ts — no dates, counts, rankings or fetches.
// --i is a row's place in the print-out; the result line lands last.

const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Stack() {
  return (
    <section className="section band alt" id="stack">
      <div className="wrap">
        <div className="eyebrow">
          <span className="idx">001</span> Stack
        </div>
        <h2 className="h2">One request, every layer</h2>
        <div style={{ height: 28 }}></div>

        <TracePrint className="term-card trace-card">
          <div className="term-head">
            <span className="tdot" aria-hidden="true"></span>
            <span className="tdot" aria-hidden="true"></span>
            <span className="tdot" aria-hidden="true"></span>
            <span className="path mono">~/jit — trace</span>
            <span className="trace-badge" aria-hidden="true">
              200
            </span>
          </div>

          <div className="term-body">
            <p className="trace-cmd">
              <span className="trace-glyph" aria-hidden="true">
                ${" "}
              </span>
              trace --end-to-end
            </p>

            <dl className="trace-list">
              {STACK_TRACE.map(({ layer, tools }, i) => (
                <div className="trace-row" key={layer} style={order(i)}>
                  <dt className="trace-key">
                    <span aria-hidden="true">→ </span>
                    {layer}
                  </dt>
                  <dd>
                    <ul className="trace-chips">
                      {tools.map((tool) => (
                        <li className="trace-chip" key={tool}>
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="trace-result" style={order(STACK_TRACE.length)}>
              <span className="trace-stamp">
                <span aria-hidden="true">✓ </span>200 OK
              </span>
              <span className="trace-caption">every hop built by me</span>
            </p>

            <p className="trace-cmd trace-cmd-toolbox">
              <span className="trace-glyph" aria-hidden="true">
                ${" "}
              </span>
              ls ~/toolbox
            </p>

            <dl className="toolbox">
              {TOOLBOX.map(({ dir, tools }) => (
                <div className="toolbox-cell" key={dir}>
                  <dt>
                    <span className="trace-glyph" aria-hidden="true">
                      ▸{" "}
                    </span>
                    {dir}
                  </dt>
                  <dd>
                    <ul>
                      {tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </TracePrint>
      </div>
    </section>
  );
}
