import { useTranslation } from "react-i18next";
import {
  Users,
  ShoppingCart,
  Factory,
  CheckCircle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks";

// ── Chart colors using CSS variable references ──
const CHART_COLORS = [
  "hsl(var(--primary))",
  "hsl(142 76% 36%)",
  "hsl(30 80% 55%)",
  "hsl(280 65% 60%)",
  "hsl(200 80% 55%)",
  "hsl(340 75% 55%)",
];

const RADIAN = Math.PI / 180;

// ── Mock data ──
const MONTHLY_DATA = [
  { month: "T1", current: 420, previous: 380 },
  { month: "T2", current: 380, previous: 350 },
  { month: "T3", current: 510, previous: 420 },
  { month: "T4", current: 460, previous: 400 },
  { month: "T5", current: 540, previous: 480 },
  { month: "T6", current: 580, previous: 500 },
  { month: "T7", current: 490, previous: 450 },
  { month: "T8", current: 520, previous: 470 },
  { month: "T9", current: 600, previous: 510 },
  { month: "T10", current: 550, previous: 490 },
  { month: "T11", current: 620, previous: 530 },
  { month: "T12", current: 700, previous: 580 },
];

const PRODUCTION_STATUS = [
  { name: "Đang sản xuất", value: 45, color: CHART_COLORS[1] },
  { name: "Hoàn thành", value: 120, color: CHART_COLORS[2] },
  { name: "Chờ duyệt", value: 15, color: CHART_COLORS[3] },
  { name: "Tạm dừng", value: 8, color: CHART_COLORS[4] },
];

// ── Component ──

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();

  // Mock stats — replace with real queries when BE ready
  const stats = [
    {
      title: t("dashboard.stats.onlineEmployees"),
      value: "24",
      change: "+3",
      changeUp: true,
      icon: Users,
    },
    {
      title: t("dashboard.stats.monthlyOrders"),
      value: "156",
      change: "+12%",
      changeUp: true,
      icon: ShoppingCart,
    },
    {
      title: t("dashboard.stats.inProduction"),
      value: "45",
      change: "-2",
      changeUp: false,
      icon: Factory,
    },
    {
      title: t("dashboard.stats.completedToday"),
      value: "18",
      change: "+5",
      changeUp: true,
      icon: CheckCircle,
    },
  ];

  const revenueStats = [
    {
      title: t("dashboard.revenue.today"),
      value: "₫ 48.5M",
      change: "+8.2%",
      changeUp: true,
      icon: TrendingUp,
    },
    {
      title: t("dashboard.revenue.month"),
      value: "₫ 1.2B",
      change: "+15.3%",
      changeUp: true,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {t("dashboard.greeting", {
            lastName: user?.employee?.lastName,
            firstName: user?.employee?.firstName,
          })}
        </h1>
        <p className="mt-1 text-muted-foreground">
          {t("dashboard.subtitle")}
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="mt-1 flex items-center gap-1 text-xs">
                  {stat.changeUp ? (
                    <ArrowUpRight className="h-3 w-3 text-green-600" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-600" />
                  )}
                  <span
                    className={
                      stat.changeUp ? "text-green-600" : "text-red-600"
                    }
                  >
                    {stat.change}
                  </span>
                  <span className="text-muted-foreground">
                    {t("dashboard.vsYesterday")}
                  </span>
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Revenue cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {revenueStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="mt-1 flex items-center gap-1 text-xs text-green-600">
                  <ArrowUpRight className="h-3 w-3" />
                  {stat.change}
                  <span className="text-muted-foreground">
                    {t("dashboard.vsLastMonth")}
                  </span>
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Bar chart: Monthly comparison */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">
              {t("dashboard.charts.monthlyComparison")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={MONTHLY_DATA}
                margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                />
                <XAxis
                  dataKey="month"
                  className="text-xs"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis
                  className="text-xs"
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="current"
                  name={t("dashboard.charts.thisYear")}
                  fill={CHART_COLORS[0]}
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="previous"
                  name={t("dashboard.charts.lastYear")}
                  fill={CHART_COLORS[4]}
                  radius={[4, 4, 0, 0]}
                  opacity={0.6}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie chart: Production status */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {t("dashboard.charts.productionStatus")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={PRODUCTION_STATUS}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  label={({
                    cx,
                    cy,
                    midAngle,
                    innerRadius,
                    outerRadius,
                    percent,
                  }) => {
                    if (
                      midAngle == null ||
                      percent == null ||
                      innerRadius == null ||
                      outerRadius == null
                    )
                      return null;
                    const radius =
                      innerRadius + (outerRadius - innerRadius) * 0.5;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);
                    return (
                      <text
                        x={x}
                        y={y}
                        fill="hsl(var(--card))"
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="text-xs font-medium"
                      >
                        {`${(percent * 100).toFixed(0)}%`}
                      </text>
                    );
                  }}
                >
                  {PRODUCTION_STATUS.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
