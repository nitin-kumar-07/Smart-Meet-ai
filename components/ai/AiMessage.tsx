"use client";

type Props = {
  label: string;
  body: string;
};

export function AiMessage({ label, body }: Props) {
  return (
    <div className="rounded-md border bg-muted/40 p-2">
      <div className="mb-1 text-xs font-semibold uppercase text-muted-foreground">
        {label}
      </div>
      <p className="whitespace-pre-wrap text-sm">{body}</p>
    </div>
  );
}

