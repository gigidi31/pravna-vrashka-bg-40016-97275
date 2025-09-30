import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Scale, Star, MapPin, Briefcase, Languages, GraduationCap, Mail, Phone, ArrowLeft, MessageCircle, DollarSign, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import BookAppointmentDialog from "@/components/BookAppointmentDialog";
import AddReviewDialog from "@/components/AddReviewDialog";
import ReviewResponseDialog from "@/components/ReviewResponseDialog";

interface LawyerData {
  id: string;
  specializations: string[];
  regions: string[];
  experience_years: number | null;
  education: string | null;
  languages: string[];
  bio: string | null;
  consultation_fee: number | null;
  average_rating: number;
  total_reviews: number;
  profiles: {
    full_name: string;
    email: string;
    phone: string | null;
    avatar_url: string | null;
  } | null;
}

interface Review {
  id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  profiles: {
    full_name: string;
  } | null;
  review_responses?: {
    id: string;
    response: string;
    created_at: string;
  }[];
}

const LawyerProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [lawyer, setLawyer] = useState<LawyerData | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    if (id) {
      checkUserType();
      fetchLawyerData();
      fetchReviews();
    }
  }, [id]);

  const checkUserType = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("profiles")
        .select("user_type")
        .eq("id", user.id)
        .single();
      setIsClient(data?.user_type === "client");
      setIsOwner(user.id === id);
    }
  };

  const fetchLawyerData = async () => {
    try {
      const { data, error } = await supabase
        .from('lawyer_details')
        .select(`
          *,
          profiles (
            full_name,
            email,
            phone,
            avatar_url
          )
        `)
        .eq('profile_id', id)
        .single();

      if (error) throw error;
      setLawyer(data);
    } catch (error) {
      console.error('Error fetching lawyer:', error);
      toast({
        title: "Грешка",
        description: "Неуспешно зареждане на профила",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          profiles:client_id (
            full_name
          ),
          review_responses (
            id,
            response,
            created_at
          )
        `)
        .eq('lawyer_id', id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Зареждане...</p>
      </div>
    );
  }

  if (!lawyer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">Профилът не е намерен</p>
          <Link to="/lawyers">
            <Button>Обратно към търсене</Button>
          </Link>
        </div>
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
            <Link to="/lawyers">
              <Button variant="ghost">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Обратно
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="card-premium border-primary/10 bg-gradient-to-br from-card to-card/50">
              <CardHeader className="pb-6">
                <div className="flex items-start gap-6">
                  <Avatar className="w-32 h-32 ring-4 ring-primary/10">
                    <AvatarImage src={lawyer.profiles?.avatar_url || undefined} />
                    <AvatarFallback className="text-4xl bg-primary/10 text-primary">
                      {lawyer.profiles?.full_name?.charAt(0).toUpperCase() || 'A'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-4xl font-display mb-3">{lawyer.profiles?.full_name || 'Име не е налично'}</CardTitle>
                    <div className="flex items-center gap-2 mb-4">
                      <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                      <span className="text-2xl font-bold">{lawyer.average_rating.toFixed(1)}</span>
                      <span className="text-muted-foreground text-lg">({lawyer.total_reviews} отзива)</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {lawyer.regions.map(region => (
                        <Badge key={region} variant="secondary" className="px-3 py-1">
                          <MapPin className="w-3 h-3 mr-1" />
                          {region}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {lawyer.bio && (
                  <div>
                    <h3 className="font-semibold mb-2">За мен</h3>
                    <p className="text-muted-foreground">{lawyer.bio}</p>
                  </div>
                )}

                <Separator />

                <div className="grid md:grid-cols-2 gap-4">
                  {lawyer.experience_years && (
                    <div className="flex items-center gap-3">
                      <Briefcase className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-semibold">Опит</p>
                        <p className="text-sm text-muted-foreground">{lawyer.experience_years} години</p>
                      </div>
                    </div>
                  )}

                  {lawyer.education && (
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-semibold">Образование</p>
                        <p className="text-sm text-muted-foreground">{lawyer.education}</p>
                      </div>
                    </div>
                  )}

                  {lawyer.languages.length > 0 && (
                    <div className="flex items-center gap-3">
                      <Languages className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-semibold">Езици</p>
                        <p className="text-sm text-muted-foreground">{lawyer.languages.join(", ")}</p>
                      </div>
                    </div>
                  )}

                  {lawyer.consultation_fee && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800">
                      <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                        <DollarSign className="h-5 w-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="font-semibold">Цена на консултация</p>
                        <p className="text-lg font-bold text-green-600 dark:text-green-400">{lawyer.consultation_fee} лв</p>
                      </div>
                    </div>
                  )}
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-3">Специализации</h3>
                  <div className="flex flex-wrap gap-2">
                    {lawyer.specializations.map(spec => (
                      <Badge key={spec} variant="outline">{spec}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card className="card-premium border-primary/10 bg-gradient-to-br from-card to-card/50">
              <CardHeader>
                <CardTitle className="text-2xl font-display">Отзиви</CardTitle>
                <CardDescription className="text-base">
                  Вижте какво казват клиентите
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {reviews.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Все още няма отзиви
                  </p>
                ) : (
                  reviews.map((review) => (
                    <div key={review.id} className="border-b last:border-0 pb-6 last:pb-0">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-semibold">{review.profiles?.full_name || 'Анонимен'}</span>
                        <span className="text-xs text-muted-foreground ml-auto">
                          {new Date(review.created_at).toLocaleDateString('bg-BG')}
                        </span>
                      </div>
                      {review.comment && (
                        <p className="text-muted-foreground mb-3 leading-relaxed">{review.comment}</p>
                      )}
                      
                      {/* Lawyer Response */}
                      {review.review_responses && review.review_responses.length > 0 && (
                        <div className="mt-4 ml-6 pl-4 border-l-2 border-primary/20 bg-primary/5 p-4 rounded-r-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">Отговор от адвоката</Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(review.review_responses[0].created_at).toLocaleDateString('bg-BG')}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed">{review.review_responses[0].response}</p>
                        </div>
                      )}

                      {/* Lawyer can respond */}
                      {isOwner && (
                        <div className="mt-3">
                          <ReviewResponseDialog
                            reviewId={review.id}
                            existingResponse={review.review_responses?.[0] || null}
                            onResponseAdded={fetchReviews}
                          />
                        </div>
                      )}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Sidebar */}
          <div className="space-y-6">
            <Card className="card-premium border-primary/10 bg-gradient-to-br from-card to-card/50 sticky top-20">
              <CardHeader>
                <CardTitle className="text-2xl font-display">Свържете се</CardTitle>
                <CardDescription>Изберете начин за контакт</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isClient ? (
                  <>
                    <Button
                      className="w-full h-14 text-base font-semibold"
                      size="lg"
                      onClick={() => navigate(`/chat?with=${id}`)}
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Изпрати съобщение
                    </Button>
                    <BookAppointmentDialog
                      lawyerId={id!}
                      lawyerName={lawyer.profiles?.full_name || 'Адвокат'}
                    />
                  </>
                ) : (
                  <Link to="/auth">
                    <Button className="w-full h-14 text-base font-semibold" size="lg">
                      Влезте за да се свържете
                    </Button>
                  </Link>
                )}

                <Separator />

                <div className="space-y-3">
                  {isClient ? (
                    <>
                      {lawyer.profiles?.email && (
                        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Mail className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-muted-foreground">Имейл</p>
                            <a href={`mailto:${lawyer.profiles.email}`} className="text-sm text-primary hover:underline truncate block">
                              {lawyer.profiles.email}
                            </a>
                          </div>
                        </div>
                      )}

                      {lawyer.profiles?.phone && (
                        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Phone className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-medium text-muted-foreground">Телефон</p>
                            <a href={`tel:${lawyer.profiles.phone}`} className="text-sm text-primary hover:underline">
                              {lawyer.profiles.phone}
                            </a>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="p-4 rounded-lg bg-muted/50 text-center">
                      <p className="text-sm text-muted-foreground mb-2">
                        Контактната информация е видима само за регистрирани потребители
                      </p>
                      <Link to="/auth">
                        <Button variant="link" size="sm">
                          Влезте за да видите
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>

                {isClient && (
                  <>
                    <Separator />
                    <AddReviewDialog
                      lawyerId={id!}
                      onReviewAdded={() => {
                        fetchReviews();
                        fetchLawyerData();
                      }}
                    />
                  </>
                )}

                {isOwner && (
                  <>
                    <Separator />
                    <Link to="/lawyer-profile-edit">
                      <Button variant="outline" className="w-full" size="lg">
                        Редактирай профил
                      </Button>
                    </Link>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Quick Stats Card */}
            <Card className="card-premium border-primary/10 bg-gradient-to-br from-primary/5 to-primary/10">
              <CardHeader>
                <CardTitle className="text-lg font-display">Бърза статистика</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Средна оценка</span>
                  </div>
                  <span className="text-lg font-bold text-primary">{lawyer.average_rating.toFixed(1)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Общо отзиви</span>
                  </div>
                  <span className="text-lg font-bold text-primary">{lawyer.total_reviews}</span>
                </div>
                {lawyer.experience_years && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Опит</span>
                    </div>
                    <span className="text-lg font-bold text-primary">{lawyer.experience_years} год.</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerProfile;
