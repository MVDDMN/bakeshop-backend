export const success = (data, message = "Success") => ({ status: "success", message, data });
export const error = (message = "Error") => ({ status: "error", message });