import data from "../../../data/up11";
import { Actions } from "./actions";
import { CALL } from "./links";
import { Rise } from "./rise";

export const Phone = () => (
  <a className="up-phone" href={CALL}>
    {data.phone}
  </a>
);

/* the last thing on the shop and terrace pages: what is not written there, the shop can say */
export function Ask({ children }: { children: string }) {
  return (
    <section className="up-ask">
      <h2>
        <Rise>{children}</Rise>
      </h2>
      <Phone />
      <Actions />
    </section>
  );
}
