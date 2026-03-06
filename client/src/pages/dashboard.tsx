import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";
import { 
  TrendingUp, 
  Users, 
  Target, 
  Building2,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

const revenueData = [
  { name: "Jan", total: 45000 },
  { name: "Feb", total: 52000 },
  { name: "Mar", total: 48000 },
  { name: "Apr", total: 61000 },
  { name: "May", total: 59000 },
  { name: "Jun", total: 67000 },
  { name: "Jul", total: 72000 },
];

const leadsData = [
  { name: "Mon", count: 12 },
  { name: "Tue", count: 18 },
  { name: "Wed", count: 15 },
  { name: "Thu", count: 24 },
  { name: "Fri", count: 20 },
  { name: "Sat", count: 8 },
  { name: "Sun", count: 5 },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back. Here's what's happening with your business today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric Cards */}
        <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                <p className="text-3xl font-heading font-bold">$124,500</p>
              </div>
              <div className="p-2 bg-primary/10 text-primary rounded-lg">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-emerald-500 font-medium flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4" />
                12.5%
              </span>
              <span className="text-muted-foreground ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Active Leads</p>
                <p className="text-3xl font-heading font-bold">842</p>
              </div>
              <div className="p-2 bg-chart-2/10 text-chart-2 rounded-lg">
                <Target className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-emerald-500 font-medium flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4" />
                5.2%
              </span>
              <span className="text-muted-foreground ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Total Customers</p>
                <p className="text-3xl font-heading font-bold">1,240</p>
              </div>
              <div className="p-2 bg-chart-4/10 text-chart-4 rounded-lg">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-destructive font-medium flex items-center gap-1">
                <ArrowDownRight className="w-4 h-4" />
                1.1%
              </span>
              <span className="text-muted-foreground ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Open Opportunities</p>
                <p className="text-3xl font-heading font-bold">65</p>
              </div>
              <div className="p-2 bg-chart-3/10 text-chart-3 rounded-lg">
                <Building2 className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-emerald-500 font-medium flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4" />
                8.4%
              </span>
              <span className="text-muted-foreground ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="col-span-1 lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading">Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue trajectory for the current year</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(value) => `$${value/1000}k`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                    itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600 }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Area type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading">New Leads (This Week)</CardTitle>
            <CardDescription>Daily acquisition rate</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip 
                    cursor={{ fill: 'hsl(var(--muted)/0.5)' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                  />
                  <Bar dataKey="count" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading">Recent Activities</CardTitle>
            <CardDescription>Latest actions across your organization</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { title: "New lead captured", desc: "Sarah Jenkins from TechCorp", time: "10 mins ago", type: "lead" },
                { title: "Opportunity Won", desc: "$24,000 deal closed with Global Industries", time: "2 hours ago", type: "success" },
                { title: "Meeting scheduled", desc: "Product demo with the Design team", time: "4 hours ago", type: "meeting" },
                { title: "Contract sent", desc: "Awaiting signature from Acme Corp", time: "Yesterday", type: "doc" }
              ].map((activity, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className={`
                    mt-0.5 p-2 rounded-full 
                    ${activity.type === 'lead' ? 'bg-chart-2/10 text-chart-2' : ''}
                    ${activity.type === 'success' ? 'bg-emerald-500/10 text-emerald-500' : ''}
                    ${activity.type === 'meeting' ? 'bg-primary/10 text-primary' : ''}
                    ${activity.type === 'doc' ? 'bg-chart-4/10 text-chart-4' : ''}
                  `}>
                    {activity.type === 'lead' && <Target className="w-4 h-4" />}
                    {activity.type === 'success' && <TrendingUp className="w-4 h-4" />}
                    {activity.type === 'meeting' && <Users className="w-4 h-4" />}
                    {activity.type === 'doc' && <Building2 className="w-4 h-4" />}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold">{activity.title}</h4>
                    <p className="text-sm text-muted-foreground mt-0.5">{activity.desc}</p>
                    <span className="text-xs text-muted-foreground/70 mt-1 block">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading">Top Opportunities</CardTitle>
            <CardDescription>Deals nearing closure</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Enterprise License", company: "Global Industries", value: "$45,000", probability: 85 },
                { name: "API Integration", company: "TechCorp Inc", value: "$12,500", probability: 60 },
                { name: "Q3 Renewal", company: "Acme Corp", value: "$28,000", probability: 90 },
                { name: "Consulting Package", company: "Stark Ltd", value: "$8,000", probability: 45 }
              ].map((opp, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors">
                  <div>
                    <h4 className="text-sm font-semibold">{opp.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{opp.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-foreground block">{opp.value}</span>
                    <span className={`text-xs font-medium ${opp.probability > 70 ? 'text-emerald-500' : 'text-chart-3'}`}>
                      {opp.probability}% win prob.
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}