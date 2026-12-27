import data from "../../../data/up11";

/* A ground that changes colour by spreading: one disc for each part of the day, and the new one
   grows over the one before it. Flat colour, moved with a transform. */
export const Wash = () => (
  <div className="up-wash" aria-hidden>
    {data.day.map((part) => (
      <i key={part.id} data-for={part.id} />
    ))}
  </div>
);
