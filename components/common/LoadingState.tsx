type Props = {
  label?: string;
};

export function LoadingState({ label }: Props) {
  return (
    <div className="flex h-40 items-center justify-center">
      <p className="text-sm text-muted-foreground">
        {label ?? "Loading..."}
      </p>
    </div>
  );
}

