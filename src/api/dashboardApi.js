export const getDashboardData = async (signal) => {
  const res = await fetch(
    "https://694ba6a726e870772068b18a.mockapi.io/dashboard",
    { signal }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch dashboard data");
  }

  const data = await res.json();

  return data.reduce(
    (acc, item) => ({
      users: acc.users + item.users,
      orders: acc.orders + item.orders,
      revenue: acc.revenue + item.revenue,
      sessions: acc.sessions + item.sessions,
    }),
    { users: 0, orders: 0, revenue: 0, sessions: 0 }
  );
};
