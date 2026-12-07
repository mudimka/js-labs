import { UsageError } from "../sandbox-02/parsePort.js";

export function requireOption(values, name) {
  const value = values[name];
  if (value === undefined || value === '') {
    throw new UsageError(`Option --${name} is required`);
  }
  return value;
}
