import { toast } from "sonner";

export const notify = {
  error(message: string) {
    toast.error(message, {
      position: "top-center",
    });
  },

  success(message: string) {
    toast.success(message, {
      position: "top-center",
    });
  },

  info(message: string) {
    toast(message, {
      position: "top-center",
    });
  },
};