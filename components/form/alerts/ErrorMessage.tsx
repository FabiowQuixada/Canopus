import { Response } from "../types";

export default function ErrorMessage(props: Response) {
  if (props.ok) return null;

  return (
    <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-200">
      {props.error}
    </div>
  );
}