type Props = {
  message?: string;
};

export function ErrorState({ message }: Props) {
  return (
    <div className="flex h-40 items-center justify-center">
      <p className="text-sm text-destructive">
        {message ?? "Something went wrong."}
      </p>
    </div>
  );
}

