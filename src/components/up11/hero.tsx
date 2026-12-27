import data from "../../../data/up11";
import { Actions } from "./actions";
import { Clock, Headline, Hint } from "./clock";
import { Wash } from "./wash";

export function Hero() {
  return (
    <section className="up-hero">
      <Wash />
      <Headline />
      <p className="up-line">{data.home.line}</p>
      <Clock />
      <Hint />
      <Actions />
    </section>
  );
}
