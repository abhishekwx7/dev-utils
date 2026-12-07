export async function getUserName(userId, fetchUser) {
  const user = await fetchUser(userId);
  return user.name;
}
