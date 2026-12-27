import Link from "next/link";
import data from "../../../data/up11";
import { HOME, PAGES } from "./links";
import { Rise } from "./rise";

export function Foot() {
  return (
    <footer className="up-foot">
      <p className="up-foot-name">
        <Link href={HOME}>
          <Rise>{data.nameTop}</Rise> <Rise>{data.nameBottom}</Rise>
        </Link>
      </p>
      <ul>
        {PAGES.map((page) => (
          <li key={page.href}>
            <Link href={page.href}>{page.label}</Link>
          </li>
        ))}
      </ul>
      <p>{data.words.sampleNote}</p>
    </footer>
  );
}
