import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import { Briefcase, UserCheck, Target, TrendingUp } from 'lucide-react'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

export const Route = createFileRoute('/')({
  component: Home,
})

const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

const performanceData = {
  labels: months,
  datasets: [
    {
      label: 'Average Performance Score',
      data: [
        72, 74, 75, 77, 78, 79, 81, 82, 83, 84, 85, 87,
      ],
      backgroundColor: 'rgba(59, 130, 246, 0.7)',
      borderRadius: 6,
    },
  ],
}

const attendanceData = {
  labels: months,
  datasets: [
    {
      label: 'Attendance Rate (%)',
      data: [
        90, 91, 92, 92, 93, 94, 93, 94, 95, 96, 95, 96,
      ],
      borderColor: 'rgb(16, 185, 129)',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: 'rgb(16, 185, 129)',
    },
  ],
}

const departmentData = {
  labels: ['Engineering', 'Sales', 'Operations', 'HR', 'Marketing'],
  datasets: [
    {
      data: [32, 22, 20, 13, 13],
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(139, 92, 246, 0.8)',
      ],
      borderWidth: 0,
    },
  ],
}

const stats = [
  {
    title: 'Total Employees',
    value: '248',
    change: '+6 this quarter',
    icon: Briefcase,
    color: 'bg-blue-500',
  },
  {
    title: 'Top Performers',
    value: '61',
    change: '+9% vs last quarter',
    icon: UserCheck,
    color: 'bg-emerald-500',
  },
  {
    title: 'Goals Completed',
    value: '82%',
    change: '+4.3%',
    icon: Target,
    color: 'bg-amber-500',
  },
  {
    title: 'Productivity Index',
    value: '87.6',
    change: '+3.1%',
    icon: TrendingUp,
    color: 'bg-violet-500',
  },
]

function Home() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">Employee Tracker</p>
          <h1 className="text-3xl font-bold text-gray-900">
            Employee Performance Tracker
          </h1>
          <p className="mt-2 text-gray-600">
            Monitor performance, attendance, and department contribution across
            teams.
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4"
            >
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-emerald-600 font-medium">
                  {stat.change}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        {mounted && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Monthly Performance Score
              </h2>
              <Bar
                data={performanceData}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                  scales: { y: { beginAtZero: true } },
                }}
              />
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Attendance Trend
              </h2>
              <Line
                data={attendanceData}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                  scales: { y: { beginAtZero: true } },
                }}
              />
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Performance Share by Department
              </h2>
              <div className="max-w-sm mx-auto">
                <Doughnut
                  data={departmentData}
                  options={{
                    responsive: true,
                    plugins: { legend: { position: 'bottom' } },
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
