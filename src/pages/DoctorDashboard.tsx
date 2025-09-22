import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Clock, User, FileText, Phone, Calendar } from "lucide-react";

const todaysAppointments = [
  {
    id: 1,
    time: "09:00 AM",
    patient: "Rajesh Kumar",
    age: 45,
    phone: "+91 98765 43210",
    type: "Consultation",
    status: "Waiting",
    condition: "Hypertension follow-up"
  },
  {
    id: 2,
    time: "10:30 AM",
    patient: "Priya Singh",
    age: 32,
    phone: "+91 87654 32109",
    type: "Follow-up",
    status: "In Progress",
    condition: "Diabetes management"
  },
  {
    id: 3,
    time: "11:15 AM",
    patient: "Amit Gupta",
    age: 28,
    phone: "+91 76543 21098",
    type: "Check-up",
    status: "Scheduled",
    condition: "Annual physical exam"
  },
  {
    id: 4,
    time: "02:00 PM",
    patient: "Sunita Devi",
    age: 55,
    phone: "+91 65432 10987",
    type: "Consultation",
    status: "Scheduled",
    condition: "Arthritis pain management"
  },
];

const recentPatients = [
  {
    name: "Mohan Lal",
    lastVisit: "2024-09-20",
    condition: "Recovered - Flu",
    notes: "Prescribed rest and medication"
  },
  {
    name: "Kavita Sharma",
    lastVisit: "2024-09-19",
    condition: "Stable - Diabetes",
    notes: "Blood sugar levels improving"
  },
  {
    name: "Ravi Kumar",
    lastVisit: "2024-09-18",
    condition: "Follow-up - Surgery",
    notes: "Healing well, stitches removed"
  },
];

const DoctorDashboard = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Waiting":
        return "bg-warning text-warning-foreground";
      case "In Progress":
        return "bg-primary text-primary-foreground";
      case "Completed":
        return "bg-success text-success-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Doctor Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome, Dr. Sharma - Cardiology Specialist
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-shadow">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Today's Appointments</p>
                <p className="text-2xl font-bold">4</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-shadow">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-medical-teal" />
              <div>
                <p className="text-sm text-muted-foreground">Next Appointment</p>
                <p className="text-lg font-bold">09:00 AM</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-shadow">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5 text-medical-green" />
              <div>
                <p className="text-sm text-muted-foreground">Patients Seen</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-shadow">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-warning" />
              <div>
                <p className="text-sm text-muted-foreground">Reports Pending</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Appointments */}
        <Card className="lg:col-span-2 card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span>Today's Schedule</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {todaysAppointments.map((appointment) => (
                  <TableRow key={appointment.id} className="hover:bg-card-hover">
                    <TableCell className="font-medium text-primary">
                      {appointment.time}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{appointment.patient}</p>
                        <p className="text-sm text-muted-foreground">
                          Age {appointment.age} • {appointment.condition}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{appointment.type}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(appointment.status)}>
                        {appointment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <User className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Recent Patients */}
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5 text-medical-green" />
              <span>Recent Patients</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPatients.map((patient, index) => (
                <div key={index} className="p-4 rounded-lg bg-muted/50 hover:bg-card-hover transition-colors">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium">{patient.name}</h4>
                      <span className="text-xs text-muted-foreground">
                        {patient.lastVisit}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-primary">
                      {patient.condition}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {patient.notes}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="card-shadow">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-16 flex-col space-y-2">
              <FileText className="h-5 w-5" />
              <span className="text-sm">Write Prescription</span>
            </Button>
            <Button variant="outline" className="h-16 flex-col space-y-2">
              <User className="h-5 w-5" />
              <span className="text-sm">Patient History</span>
            </Button>
            <Button variant="outline" className="h-16 flex-col space-y-2">
              <Calendar className="h-5 w-5" />
              <span className="text-sm">Schedule Appointment</span>
            </Button>
            <Button variant="outline" className="h-16 flex-col space-y-2">
              <Clock className="h-5 w-5" />
              <span className="text-sm">Emergency Call</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DoctorDashboard;