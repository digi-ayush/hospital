import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Calendar as CalendarIcon, Clock, User, X, Edit } from "lucide-react";
import { format } from "date-fns";

const doctors = [
  { id: 1, name: "Dr. Sharma", specialization: "Cardiology", available: true },
  { id: 2, name: "Dr. Patel", specialization: "Pediatrics", available: true },
  { id: 3, name: "Dr. Verma", specialization: "Orthopedics", available: true },
  { id: 4, name: "Dr. Singh", specialization: "Neurology", available: false },
];

const patients = [
  { id: 1, name: "Rajesh Kumar", phone: "+91 98765 43210" },
  { id: 2, name: "Priya Singh", phone: "+91 87654 32109" },
  { id: 3, name: "Amit Gupta", phone: "+91 76543 21098" },
  { id: 4, name: "Sunita Devi", phone: "+91 65432 10987" },
];

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
];

const upcomingAppointments = [
  {
    id: 1,
    patient: "Rajesh Kumar",
    doctor: "Dr. Sharma",
    date: "2024-09-23",
    time: "10:00 AM",
    type: "Consultation",
    status: "Confirmed"
  },
  {
    id: 2,
    patient: "Priya Singh",
    doctor: "Dr. Patel",
    date: "2024-09-23",
    time: "11:30 AM",
    type: "Follow-up",
    status: "Confirmed"
  },
  {
    id: 3,
    patient: "Amit Gupta",
    doctor: "Dr. Verma",
    date: "2024-09-24",
    time: "09:30 AM",
    type: "Check-up",
    status: "Pending"
  },
];

const AppointmentBooking = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDoctor && selectedPatient && selectedDate && selectedTime) {
      // Handle booking logic here
      console.log("Booking appointment:", {
        doctor: selectedDoctor,
        patient: selectedPatient,
        date: selectedDate,
        time: selectedTime,
      });
      
      // Reset form
      setSelectedDoctor("");
      setSelectedPatient("");
      setSelectedTime("");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Appointment Booking</h1>
        <p className="text-muted-foreground">
          Schedule and manage patient appointments
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Booking Form */}
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              <span>Book New Appointment</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleBookAppointment} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="doctor">Select Doctor</Label>
                <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors
                      .filter(doctor => doctor.available)
                      .map((doctor) => (
                        <SelectItem key={doctor.id} value={doctor.name}>
                          {doctor.name} - {doctor.specialization}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="patient">Select Patient</Label>
                <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.name}>
                        {patient.name} - {patient.phone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Select Date</Label>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Select Time</Label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit" 
                className="w-full medical-gradient hover-shadow"
                disabled={!selectedDoctor || !selectedPatient || !selectedDate || !selectedTime}
              >
                Book Appointment
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Appointment Summary */}
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>Appointment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedDate && (
              <div className="p-4 rounded-lg bg-primary-light border border-primary/20">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CalendarIcon className="h-4 w-4 text-primary" />
                    <span className="font-medium">
                      {format(selectedDate, "EEEE, MMMM do, yyyy")}
                    </span>
                  </div>
                  {selectedTime && (
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{selectedTime}</span>
                    </div>
                  )}
                  {selectedDoctor && (
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-primary" />
                      <span>{selectedDoctor}</span>
                    </div>
                  )}
                  {selectedPatient && (
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-primary" />
                      <span>{selectedPatient}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <h4 className="font-medium">Available Doctors Today</h4>
              <div className="space-y-2">
                {doctors
                  .filter(doctor => doctor.available)
                  .map((doctor) => (
                    <div key={doctor.id} className="flex items-center justify-between p-2 rounded bg-medical-green-light">
                      <span className="text-sm font-medium">{doctor.name}</span>
                      <span className="text-xs text-muted-foreground">{doctor.specialization}</span>
                    </div>
                  ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Appointments */}
      <Card className="card-shadow">
        <CardHeader>
          <CardTitle>Upcoming Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {upcomingAppointments.map((appointment) => (
                <TableRow key={appointment.id} className="hover:bg-card-hover">
                  <TableCell className="font-medium">{appointment.patient}</TableCell>
                  <TableCell>{appointment.doctor}</TableCell>
                  <TableCell>{appointment.date}</TableCell>
                  <TableCell>{appointment.time}</TableCell>
                  <TableCell>{appointment.type}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      appointment.status === "Confirmed" 
                        ? "bg-success text-success-foreground"
                        : "bg-warning text-warning-foreground"
                    }`}>
                      {appointment.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AppointmentBooking;