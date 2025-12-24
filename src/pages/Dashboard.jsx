import { useMemo } from "react";
import { Users, ShoppingCart, DollarSign, Activity } from "lucide-react";
import { useDashboardData } from "../hooks/useDashboardData";
import { useUsers } from "../hooks/useUsers";
import KpiCard from "../components/KpiCard";
import UserCard from "../components/UserCard";

const Dashboard = () => {
  const { data, loading } = useDashboardData();
  const { users, loading: usersLoading } = useUsers();

  const cards = useMemo(() => {
    if (!data) return [];
    return [
      { title: "Users", value: data.users, icon: Users },
      { title: "Orders", value: data.orders, icon: ShoppingCart },
      { title: "Revenue", value: `₹${data.revenue}`, icon: DollarSign },
      { title: "Sessions", value: data.sessions, icon: Activity },
    ];
  }, [data]);

  if (loading) return <p className="p-6">Loading dashboard...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 bg-white rounded-2xl p-6 shadow">
        {cards.map((card) => (
          <KpiCard key={card.title} {...card} />
        ))}
      </div>

      {/* Users Section */}
      <h2 className="text-xl font-semibold mb-4">Users</h2>

      {usersLoading ? (
        <p>Loading users...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
