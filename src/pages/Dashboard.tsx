import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scale, LogOut, User, Star, Briefcase, Calendar, MessageCircle, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  user_type: "lawyer" | "client";
}

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    appointments: 0,
    messages: 0,
    reviews: 0,
  });

  useEffect(() => {
    checkUser();
    loadStats();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate('/auth');
      return;
    }

    fetchProfile(session.user.id);
  };

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;
      setProfile(data as Profile);
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast({
        title: "Грешка",
        description: "Неуспешно зареждане на профила",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const [appointmentsRes, conversationsRes, reviewsRes] = await Promise.all([
        supabase
          .from("appointments")
          .select("id", { count: "exact", head: true })
          .or(`client_id.eq.${user.id},lawyer_id.eq.${user.id}`),
        supabase
          .from("conversations")
          .select("id", { count: "exact", head: true })
          .or(`client_id.eq.${user.id},lawyer_id.eq.${user.id}`),
        supabase
          .from("reviews")
          .select("id", { count: "exact", head: true })
          .or(`client_id.eq.${user.id},lawyer_id.eq.${user.id}`),
      ]);

      setStats({
        appointments: appointmentsRes.count || 0,
        messages: conversationsRes.count || 0,
        reviews: reviewsRes.count || 0,
      });
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Зареждане...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Профилът не е намерен</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Scale className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">ЮристБГ</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{profile.full_name}</span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Изход
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Табло</h1>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="card-premium border-primary/10 bg-gradient-to-br from-card to-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-display">
                  <User className="h-6 w-6 text-primary" />
                  Профил
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">
                        {profile.full_name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-lg">{profile.full_name}</p>
                      <Badge className="mt-1">
                        {profile.user_type === 'lawyer' ? 'Адвокат' : 'Клиент'}
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-xs text-muted-foreground mb-1">Имейл</p>
                      <p className="font-medium">{profile.email}</p>
                    </div>
                    {profile.phone && (
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground mb-1">Телефон</p>
                        <p className="font-medium">{profile.phone}</p>
                      </div>
                    )}
                  </div>
                  {profile.user_type === "lawyer" && (
                    <Button
                      onClick={() => navigate("/lawyer-profile-edit")}
                      className="w-full mt-4"
                      size="lg"
                    >
                      Редактирай профил
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="card-premium border-primary/10 bg-gradient-to-br from-card to-card/50">
                <CardHeader>
                  <CardTitle className="text-lg font-display flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Срещи
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-display font-bold text-primary mb-2">{stats.appointments}</p>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-primary hover:underline"
                    onClick={() => navigate("/appointments")}
                  >
                    Виж всички →
                  </Button>
                </CardContent>
              </Card>

              <Card className="card-premium border-primary/10 bg-gradient-to-br from-card to-card/50">
                <CardHeader>
                  <CardTitle className="text-lg font-display flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-primary" />
                    Съобщения
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-display font-bold text-primary mb-2">{stats.messages}</p>
                  <p className="text-sm text-muted-foreground">Активни разговори</p>
                </CardContent>
              </Card>

              <Card className="card-premium border-primary/10 bg-gradient-to-br from-card to-card/50">
                <CardHeader>
                  <CardTitle className="text-lg font-display flex items-center gap-2">
                    <Star className="h-5 w-5 text-primary" />
                    Отзиви
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-display font-bold text-primary mb-2">{stats.reviews}</p>
                  <p className="text-sm text-muted-foreground">
                    {profile?.user_type === "lawyer" ? "Получени" : "Написани"}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card className="card-premium border-primary/10 bg-gradient-to-br from-card to-card/50">
            <CardHeader>
              <CardTitle className="text-2xl font-display">Бърз достъп</CardTitle>
              <CardDescription>Най-използваните функции</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/lawyers" className="block">
                <Button variant="outline" className="w-full justify-start h-12 text-base hover:bg-primary/5 hover:border-primary/30" size="lg">
                  <Search className="mr-2 h-5 w-5" />
                  Търси адвокати
                </Button>
              </Link>
              {profile.user_type === 'lawyer' ? (
                <>
                  <Link to={`/lawyer/${profile.id}`} className="block">
                    <Button variant="outline" className="w-full justify-start h-12 text-base hover:bg-primary/5 hover:border-primary/30" size="lg">
                      <User className="mr-2 h-5 w-5" />
                      Виж моя публичен профил
                    </Button>
                  </Link>
                  <Link to="/appointments" className="block">
                    <Button variant="outline" className="w-full justify-start h-12 text-base hover:bg-primary/5 hover:border-primary/30" size="lg">
                      <Calendar className="mr-2 h-5 w-5" />
                      Управление на срещи
                    </Button>
                  </Link>
                </>
              ) : (
                <Link to="/appointments" className="block">
                  <Button variant="outline" className="w-full justify-start h-12 text-base hover:bg-primary/5 hover:border-primary/30" size="lg">
                    <Calendar className="mr-2 h-5 w-5" />
                    Моите срещи
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
