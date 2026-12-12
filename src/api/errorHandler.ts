import { isAxiosError } from "axios";

const GENERIC_ERROR_MESSAGE = "Something went wrong";

interface ErrorResponseBody {
  errorMessage?: string;
}

interface INotifier {
  notify?: (message: string) => void;
}

// the toast provider registers its showToast here, because query/mutation
// caches live outside React and cannot use context directly
let errorNotifier: INotifier | null = null;

export function setErrorNotifier(notifier: INotifier | null) {
  errorNotifier = notifier;
}

export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ErrorResponseBody>(error) && error.response) {
    const { status, data } = error.response;
    const backendMessage = data?.errorMessage;

    if (status >= 400 && status < 500 && backendMessage) {
      return backendMessage;
    }
  }

  return GENERIC_ERROR_MESSAGE;
}

export function notifyError(error: unknown) {
  errorNotifier?.notify?.(getErrorMessage(error));
}
