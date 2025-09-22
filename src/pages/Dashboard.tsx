import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Users, Calendar as CalendarIcon, Clock, UserCheck } from "lucide-react";
import { useState } from "react";

const statsCards = [
  {
    title: "Total Patients",
    value: "1,247",
    icon: Users,
    color: "bg-primary",
  },
  {
    title: "Appointments Today",
    value: "23",
    icon: CalendarIcon,
    color: "bg-medical-teal",
  },
  {
    title: "Upcoming Appointments",
    value: "47",
    icon: Clock,
    color: "bg-medical-green",
  },
  {
    title: "Doctors Available",
    value: "8",
    icon: UserCheck,
    color: "bg-warning",
  },
];

const todaysAppointments = [
  { time: "09:00 AM", patient: "Rajesh Kumar", doctor: "Dr. Sharma", type: "Consultation" },
  { time: "10:30 AM", patient: "Priya Singh", doctor: "Dr. Patel", type: "Follow-up" },
  { time: "11:15 AM", patient: "Amit Gupta", doctor: "Dr. Sharma", type: "Check-up" },
  { time: "02:00 PM", patient: "Sunita Devi", doctor: "Dr. Verma", type: "Consultation" },
  { time: "03:30 PM", patient: "Rohit Mehra", doctor: "Dr. Patel", type: "Emergency" },
];

const Dashboard = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to Indu Hospital Management System
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <Card key={index} className="card-shadow hover:hover-shadow transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Appointments */}
        <Card className="lg:col-span-2 card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              <span>Today's Appointments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaysAppointments.map((appointment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-card-hover transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-sm font-medium text-primary">
                      {appointment.time}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {appointment.patient}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {appointment.doctor} • {appointment.type}
                      </p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    appointment.type === "Emergency" 
                      ? "bg-destructive text-destructive-foreground"
                      : "bg-success text-success-foreground"
                  }`}>
                    {appointment.type}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Calendar Widget */}
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border-0"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;