import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  IndianRupee,
  Calendar,
  Users,
  Package,
  ArrowRight,
  TrendingUp,
  RefreshCw,
} from 'lucide-react';
import {
  adminService,
  type DashboardMetrics,
  type LatestOrder,
} from '../../services/adminService';
import { LoadingState, ErrorState } from '../../components/common/LayoutUtils';

export const AdminDashboardPage: React.FC = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [latestOrders, setLatestOrders] = useState<LatestOrder[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = async () => {
    try {
      setIsLoading(true);
      const [m, orders] = await Promise.all([
        adminService.getDashboardMetrics(),
        adminService.getLatestOrders(),
      ]);
      setMetrics(m);
      setLatestOrders(orders);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard metrics');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    document.title = 'Admin Dashboard | KANNIMAR';
    loadDashboard();
  }, []);

  const getStatusBadge = (status: string) => {
    const map: Record<string, { bg: string; text: string }> = {
      INITIATED: { bg: 'bg-amber-100', text: 'text-amber-800' },
      CONFIRMED: { bg: 'bg-blue-100', text: 'text-blue-800' },
      READY_TRANSIT: { bg: 'bg-purple-100', text: 'text-purple-800' },
      SHIPPED: { bg: 'bg-indigo-100', text: 'text-indigo-800' },
      CLOSED: { bg: 'bg-emerald-100', text: 'text-emerald-800' },
      CANCELLED: { bg: 'bg-red-100', text: 'text-red-800' },
    };
    const s = map[status] || { bg: 'bg-stone-100', text: 'text-stone-800' };
    return (
      <span className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${s.bg} ${s.text}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="py-20">
        <LoadingState message="Aggregating live store performance and metrics..." />
      </div>
    );
  }

  if (error || !metrics) {
    return (
      <div className="py-20">
        <ErrorState message={error || 'Failed to load metrics'} onRetry={loadDashboard} />
      </div>
    );
  }

  const kpis = [
    {
      title: 'Total Orders',
      value: metrics.totalOrders.toLocaleString('en-IN'),
      icon: ShoppingBag,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Total Received',
      value: `₹${metrics.totalAmountReceived.toLocaleString('en-IN')}`,
      icon: IndianRupee,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      title: 'This Month Orders',
      value: metrics.thisMonthOrderCount.toLocaleString('en-IN'),
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'This Month Received',
      value: `₹${metrics.thisMonthAmountReceived.toLocaleString('en-IN')}`,
      icon: TrendingUp,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      title: 'Total Customers',
      value: metrics.totalCustomers.toLocaleString('en-IN'),
      icon: Users,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      title: 'Total Products',
      value: metrics.totalProducts.toLocaleString('en-IN'),
      icon: Package,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
            Real-Time Analytics
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#2C190F]">
            Executive Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={loadDashboard}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 text-xs font-semibold shadow-xs transition-colors self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Metrics</span>
        </button>
      </div>

      {/* 6 Real KPI Aggregates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs hover:shadow-sm transition-shadow flex items-center justify-between"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                {kpi.title}
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#2C190F]">
                {kpi.value}
              </h3>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${kpi.bgColor} ${kpi.color}`}>
              <kpi.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Latest Orders Section */}
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#2C190F]">
              Recent Orders
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Latest 10 order transactions placed across all customer accounts
            </p>
          </div>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#496845] hover:text-[#2C190F] transition-colors"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {latestOrders.length === 0 ? (
          <div className="p-12 text-center text-stone-500 text-sm">
            No orders found yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-stone-700">
              <thead className="bg-[#FAF8F5] text-[11px] font-bold uppercase tracking-wider text-stone-500 border-b border-stone-100">
                <tr>
                  <th className="py-3 px-6">Order #</th>
                  <th className="py-3 px-6">Customer</th>
                  <th className="py-3 px-6">Mobile</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Amount</th>
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-sans">
                {latestOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-6 font-mono font-bold text-stone-900">
                      {ord.orderNumber}
                    </td>
                    <td className="py-3.5 px-6 font-medium text-stone-900">
                      {ord.customerName || 'Customer'}
                    </td>
                    <td className="py-3.5 px-6 font-mono text-xs text-stone-500">
                      {ord.customerMobile}
                    </td>
                    <td className="py-3.5 px-6">
                      {getStatusBadge(ord.status)}
                    </td>
                    <td className="py-3.5 px-6 text-right font-serif font-bold text-stone-900">
                      ₹{ord.totalAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-6 text-xs text-stone-500">
                      {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <Link
                        to={`/admin/orders/${ord.id}`}
                        className="text-xs font-semibold text-[#496845] hover:text-[#2C190F]"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

