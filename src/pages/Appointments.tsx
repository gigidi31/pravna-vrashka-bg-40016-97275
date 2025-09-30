import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Calendar, Clock, MapPin, Video } from "lucide-react";

interface Appointment {
  id: string;
  appointment_date: string;
  duration_minutes: number;
  type: "online" | "in-person";
  status: "pending" | "confirmed" | "cancelled" | "completed";
  notes: string | null;
  client_id: string;
  lawyer_id: string;
  client?: { full_name: string };
  lawyer?: { full_name: string };
}

export default function Appointments() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [userType, setUserType] = useState<string>("");

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/auth");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("user_type")
        .eq("id", user.id)
        .single();

      setUserType(profile?.user_type || "");

      const { data: appointmentsData, error } = await supabase
        .from("appointments")
        .select(`
          *,
          client:profiles!appointments_client_id_fkey(full_name),
          lawyer:profiles!appointments_lawyer_id_fkey(full_name)
        `)
        .or(`client_id.eq.${user.id},lawyer_id.eq.${user.id}`)
        .order("appointment_date", { ascending: true });

      if (error) throw error;

      setAppointments((appointmentsData || []) as Appointment[]);
    } catch (error) {
      console.error("Error loading appointments:", error);
      toast({
        title: "Грешка",
        description: "Неуспешно зареждане на срещите",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (appointmentId: string, status: string) => {
    try {
      const { error } = await supabase
        .from("appointments")
        .update({ status })
        .eq("id", appointmentId);

      if (error) throw error;

      toast({
        title: "Успешно",
        description: "Статусът на срещата е обновен",
      });

      loadAppointments();
    } catch (error) {
      console.error("Error updating appointment:", error);
      toast({
        title: "Грешка",
        description: "Неуспешно обновяване на статуса",
        variant: "destructive",
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-green-500";
      case "pending": return "bg-yellow-500";
      case "cancelled": return "bg-red-500";
      case "completed": return "bg-blue-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed": return "Потвърдена";
      case "pending": return "Очаква";
      case "cancelled": return "Отказана";
      case "completed": return "Приключена";
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-6xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Срещи</h1>
          <Button variant="outline" onClick={() => navigate("/dashboard")}>
            Назад към табло
          </Button>
        </div>

        <div className="grid gap-4">
          {appointments.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                Няма предстоящи срещи
              </CardContent>
            </Card>
          ) : (
            appointments.map((appointment) => (
              <Card key={appointment.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">
                        {userType === "client"
                          ? appointment.lawyer?.full_name
                          : appointment.client?.full_name}
                      </CardTitle>
                      <div className="flex gap-2 mt-2">
                        <Badge className={getStatusColor(appointment.status)}>
                          {getStatusText(appointment.status)}
                        </Badge>
                        <Badge variant="outline">
                          {appointment.type === "online" ? (
                            <>
                              <Video className="h-3 w-3 mr-1" />
                              Онлайн
                            </>
                          ) : (
                            <>
                              <MapPin className="h-3 w-3 mr-1" />
                              На място
                            </>
                          )}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {new Date(appointment.appointment_date).toLocaleDateString("bg-BG")}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {new Date(appointment.appointment_date).toLocaleTimeString("bg-BG", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {" "}({appointment.duration_minutes} мин)
                    </div>
                  </div>

                  {appointment.notes && (
                    <p className="text-sm text-muted-foreground">
                      <strong>Бележки:</strong> {appointment.notes}
                    </p>
                  )}

                  {userType === "lawyer" && appointment.status === "pending" && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => updateStatus(appointment.id, "confirmed")}
                      >
                        Потвърди
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => updateStatus(appointment.id, "cancelled")}
                      >
                        Откажи
                      </Button>
                    </div>
                  )}

                  {appointment.status === "confirmed" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(appointment.id, "completed")}
                    >
                      Маркирай като приключена
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}