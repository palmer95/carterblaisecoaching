import { meals } from "@/content/site";
import { Draft } from "./ui";

const log = [["Incline press", "4 sets", 100], ["Chest-supported row", "4 sets", 100], ["Lateral raise", "3 sets", 66], ["Cable curl", "3 sets", 0]] as const;

function Train() {
  return (
    <div className="card-ui" aria-hidden="true">
      <h4>Upper day</h4>
      {log.map(([n, s, p]) => (
        <div className="set" key={n}>
          <span>{n}</span>
          <span>{s}</span>
          <i><b style={{ width: `${p}%` }} /></i>
        </div>
      ))}
    </div>
  );
}
function Eat() {
  if (meals.length === 0)
    return (
      <div className="meals empty">
        <div /><div /><div />
        <Draft>Photos of Carter&apos;s own meals go here</Draft>
      </div>
    );
  return (
    <div className="meals">
      {meals.slice(0, 3).map((m) => <img key={m.src} src={m.src} alt={m.alt} loading="lazy" />)}
    </div>
  );
}
function Check() {
  return (
    <div className="card-ui" aria-hidden="true">
      <h4>Sunday check-in</h4>
      {[["Sleep", 4], ["Energy", 3], ["Hunger", 2], ["Training", 5]].map(([n, v]) => (
        <div className="rate" key={n}>
          <span>{n}</span>
          <div>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= Number(v) ? "on" : ""} />)}</div>
        </div>
      ))}
    </div>
  );
}
function Chat() {
  return (
    <div className="card-ui chat" aria-hidden="true">
      <p>Left shoulder felt off on presses today. Swap it or push through?</p>
      <div className="typing"><i /><i /><i /></div>
      <small>Carter is typing</small>
    </div>
  );
}

const items = [
  { c: "pink", t: "Training that fits you", d: "Your lifts, your sets, your week. Written for your body, your goal and your gym.", art: <Train /> },
  { c: "teal", t: "Food you will actually eat", d: "Specific foods picked for your needs and taste, with the macros worked out. No sad chicken in a tub.", art: <Eat /> },
  { c: "blue", t: "A check-in every week", d: "Every week on All-Inclusive, Carter looks at how it is going and changes the plan when it needs changing.", art: <Check /> },
  { c: "white", t: "Carter in your corner", d: "All-Inclusive comes with daily access by text or call. Reach him when you are stuck, sore or ready for more.", art: <Chat /> },
];

export function Included() {
  return (
    <div className="deck">
      {items.map((i) => (
        <article key={i.t} className={`slab ${i.c}`}>
          <div className="wrap split">
            <div>
              <h2>{i.t}</h2>
              <p className="lead">{i.d}</p>
            </div>
            {i.art}
          </div>
        </article>
      ))}
    </div>
  );
}
