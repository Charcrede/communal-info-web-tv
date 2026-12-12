import { UserRound } from "lucide-react";

export default function AuthorByline({ name }: { name?: string | null }) {
  if (!name?.trim()) return null;
  return (
    <span className="author-byline">
      <span className="author-avatar"><UserRound size={17} aria-hidden="true" /></span>
      {name}
    </span>
  );
}
