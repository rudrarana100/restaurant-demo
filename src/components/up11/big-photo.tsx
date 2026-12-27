import { Picture } from "./picture";

/* the large photo at the top of a shelf or product page, where a tapped photo lands */
export const BigPhoto = ({ photo, alt, wrap }: { photo: string; alt: string; wrap: number }) => (
  <div className="up-big">
    <Picture photo={photo} alt={alt} wrap={wrap} isBig isFirst />
  </div>
);
