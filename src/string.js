export function isValidUsername(username) {
  return username.trim().length > 0 && username.length >= 3;
}
