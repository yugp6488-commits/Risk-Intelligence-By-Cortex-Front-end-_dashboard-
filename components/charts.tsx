"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar } from "recharts";
import { departmentData, remediationData, severityData, trendData } from "@/data/demo";

const tooltipStyle = { border: "1px solid #e8edf5", borderRadius: 10, boxShadow: "0 8px 24px rgba(20,38,70,.12)", fontSize: 12 };

export function SeverityChart() {
  return <div className="h-[222px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={severityData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={58} outerRadius={83} paddingAngle={3} stroke="none">
          {severityData.map((item) => <Cell key={item.name} fill={item.color}/>)}
        </Pie>
        <Tooltip formatter={(value: number, name: string) => [`${value} findings · ${((value / 1000) * 100).toFixed(0)}%`, name]} contentStyle={tooltipStyle}/>
        <text x="50%" y="47%" textAnchor="middle" className="fill-slate-800" fontSize="23" fontWeight="700">1,000</text>
        <text x="50%" y="58%" textAnchor="middle" className="fill-slate-400" fontSize="10">total findings</text>
      </PieChart>
    </ResponsiveContainer>
  </div>;
}

export function RemediationChart() {
  return <div className="relative h-[170px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={remediationData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={52} outerRadius={70} paddingAngle={3} stroke="none">
          {remediationData.map((item) => <Cell key={item.name} fill={item.color}/>)}
        </Pie>
        <Tooltip formatter={(value: number) => [`${value} findings`, ""]} contentStyle={tooltipStyle}/>
      </PieChart>
    </ResponsiveContainer>
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="text-[22px] font-bold text-slate-800">36%</span><span className="text-[10px] text-slate-400">resolved</span></div>
  </div>;
}

export function TrendChart() {
  return <div className="h-[232px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={trendData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="#eef1f6" strokeDasharray="3 3" vertical={false}/>
        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} dy={8}/>
        <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }} />
        <Tooltip contentStyle={tooltipStyle}/>
        <Line type="monotone" dataKey="opened" name="Opened" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 3, fill: "#2563eb", strokeWidth: 0 }} activeDot={{ r: 5 }}/>
        <Line type="monotone" dataKey="resolved" name="Resolved" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 3, fill: "#8b5cf6", strokeWidth: 0 }} activeDot={{ r: 5 }}/>
      </LineChart>
    </ResponsiveContainer>
  </div>;
}

export function DepartmentChart() {
  return <div className="h-[232px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={departmentData} margin={{ top: 10, right: 0, left: -22, bottom: 0 }} barGap={3}>
        <CartesianGrid stroke="#eef1f6" strokeDasharray="3 3" vertical={false}/>
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 9 }} dy={8}/>
        <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 10 }}/>
        <Tooltip contentStyle={tooltipStyle}/>
        <Bar dataKey="critical" name="Critical" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]}/>
        <Bar dataKey="other" name="Other findings" stackId="a" fill="#c7d7f5" radius={[4, 4, 0, 0]}/>
      </BarChart>
    </ResponsiveContainer>
  </div>;
}
