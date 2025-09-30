import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Scale, Search, Star, MapPin, Briefcase, TrendingUp, Sparkles, DollarSign } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface LawyerProfile {
  id: string;
  profile_id: string;
  specializations: string[];
  regions: string[];
  experience_years: number | null;
  bio: string | null;
  average_rating: number;
  total_reviews: number;
  is_promoted: boolean;
  consultation_fee: number | null;
  profiles: {
    full_name: string;
    avatar_url: string | null;
  } | null;
}

const SPECIALIZATIONS = [
  "Наказателно право",
  "Гражданско право",
  "Семейно право",
  "Трудово право",
  "Административно право",
  "Търговско право",
  "Имуществено право",
  "Данъчно право",
];

const REGIONS = [
  "София",
  "Пловдив",
  "Варна",
  "Бургас",
  "Русе",
  "Стара Загора",
  "Плевен",
  "Добрич",
];

const Lawyers = () => {
  const [searchParams] = useSearchParams();
  const [lawyers, setLawyers] = useState<LawyerProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>(searchParams.get("specialization") || "all");
  const [selectedRegion, setSelectedRegion] = useState<string>(searchParams.get("region") || "all");
  const [selectedTariff, setSelectedTariff] = useState<string>(searchParams.get("tariff") || "all");

  useEffect(() => {
    fetchLawyers();
  }, [selectedSpecialization, selectedRegion, selectedTariff]);

  const fetchLawyers = async () => {
    try {
      let query = supabase
        .from('lawyer_details')
        .select(`
          *,
          profiles (
            full_name,
            avatar_url
          )
        `)
        .order('is_promoted', { ascending: false })
        .order('average_rating', { ascending: false });

      const { data, error } = await query;

      if (error) throw error;

      // Filter out lawyers without valid profile data
      let filteredData = (data || []).filter(lawyer => lawyer.profiles !== null);

      if (selectedSpecialization !== "all") {
        filteredData = filteredData.filter(lawyer =>
          lawyer.specializations.includes(selectedSpecialization)
        );
      }

      if (selectedRegion !== "all") {
        filteredData = filteredData.filter(lawyer =>
          lawyer.regions.includes(selectedRegion)
        );
      }

      if (selectedTariff !== "all") {
        filteredData = filteredData.filter(lawyer => {
          const fee = lawyer.consultation_fee || 0;
          switch (selectedTariff) {
            case "50-100":
              return fee >= 50 && fee <= 100;
            case "100-150":
              return fee > 100 && fee <= 150;
            case "150-200":
              return fee > 150 && fee <= 200;
            case "200-300":
              return fee > 200 && fee <= 300;
            case "300+":
              return fee > 300;
            default:
              return true;
          }
        });
      }

      if (searchTerm) {
        filteredData = filteredData.filter(lawyer =>
          lawyer.profiles?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          lawyer.bio?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setLawyers(filteredData);
    } catch (error) {
      console.error('Error fetching lawyers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLawyers();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Scale className="h-6 w-6 text-primary transition-transform group-hover:scale-110" />
            <span className="font-bold text-xl bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">ЮристБГ</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="outline" className="hover:scale-105 transition-transform">Вход</Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        {/* Hero Section with Search */}
        <div className="mb-12 text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Над {lawyers.length} Квалифицирани Адвокати</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gradient-premium">
            Намерете Вашия Адвокат
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
            Професионална правна помощ от проверени специалисти в цяла България
          </p>
        </div>

        {/* Enhanced Search and Filters */}
        <div className="mb-12">
          <div className="bg-white dark:bg-card p-8 rounded-2xl shadow-2xl border-2 border-primary/10 animate-scale-in">
            <div className="grid md:grid-cols-4 gap-5">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground z-10" />
                <Input
                  placeholder="Търсене по име или ключови думи..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 h-14 text-base border-2 focus-visible:ring-primary rounded-xl"
                />
              </div>

              <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                <SelectTrigger className="h-14 text-base border-2 rounded-xl font-medium">
                  <SelectValue placeholder="Специализация" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="all">Всички специализации</SelectItem>
                  {SPECIALIZATIONS.map(spec => (
                    <SelectItem key={spec} value={spec} className="text-base">{spec}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="h-14 text-base border-2 rounded-xl font-medium">
                  <SelectValue placeholder="Регион" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="all">Всички региони</SelectItem>
                  {REGIONS.map(region => (
                    <SelectItem key={region} value={region} className="text-base">{region}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedTariff} onValueChange={setSelectedTariff}>
                <SelectTrigger className="h-14 text-base border-2 rounded-xl font-medium">
                  <SelectValue placeholder="Тарифа" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="all">Всички тарифи</SelectItem>
                  <SelectItem value="50-100" className="text-base">50-100 лв</SelectItem>
                  <SelectItem value="100-150" className="text-base">100-150 лв</SelectItem>
                  <SelectItem value="150-200" className="text-base">150-200 лв</SelectItem>
                  <SelectItem value="200-300" className="text-base">200-300 лв</SelectItem>
                  <SelectItem value="300+" className="text-base">Над 300 лв</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Active Filters Display */}
            {(selectedSpecialization !== "all" || selectedRegion !== "all" || selectedTariff !== "all" || searchTerm) && (
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-sm font-medium text-muted-foreground">Активни филтри:</span>
                  {searchTerm && (
                    <Badge variant="secondary" className="gap-2 py-1.5 px-3">
                      Търсене: {searchTerm}
                      <button onClick={() => setSearchTerm("")} className="hover:text-destructive">×</button>
                    </Badge>
                  )}
                  {selectedSpecialization !== "all" && (
                    <Badge variant="secondary" className="gap-2 py-1.5 px-3">
                      {selectedSpecialization}
                      <button onClick={() => setSelectedSpecialization("all")} className="hover:text-destructive">×</button>
                    </Badge>
                  )}
                  {selectedRegion !== "all" && (
                    <Badge variant="secondary" className="gap-2 py-1.5 px-3">
                      {selectedRegion}
                      <button onClick={() => setSelectedRegion("all")} className="hover:text-destructive">×</button>
                    </Badge>
                  )}
                  {selectedTariff !== "all" && (
                    <Badge variant="secondary" className="gap-2 py-1.5 px-3">
                      Тарифа: {selectedTariff} лв
                      <button onClick={() => setSelectedTariff("all")} className="hover:text-destructive">×</button>
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedSpecialization("all");
                      setSelectedRegion("all");
                      setSelectedTariff("all");
                    }}
                    className="ml-auto text-primary hover:text-primary/80"
                  >
                    Изчисти всички
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Card key={n} className="h-full">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Skeleton className="w-16 h-16 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : lawyers.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Няма резултати</h3>
            <p className="text-muted-foreground">Няма намерени адвокати с тези критерии. Опитайте с други филтри.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lawyers.map((lawyer, index) => (
              <Link 
                key={lawyer.id} 
                to={`/lawyer/${lawyer.profile_id}`}
                className="group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Card className="h-full hover:shadow-2xl hover:border-primary/50 transition-all duration-300 relative overflow-hidden group-hover:-translate-y-1 animate-fade-in bg-gradient-to-br from-card to-card/50">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {lawyer.is_promoted && (
                    <div className="absolute top-0 right-0 z-10">
                      <div className="relative">
                        <Badge className="rounded-none rounded-bl-xl bg-gradient-to-r from-primary via-primary/90 to-accent shadow-lg pr-4 pl-3 py-1.5 border-0">
                          <TrendingUp className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
                          <span className="font-semibold">Промоция</span>
                        </Badge>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-md opacity-50" />
                      </div>
                    </div>
                  )}
                  
                  <CardHeader className="relative z-10">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all">
                        <Scale className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                          {lawyer.profiles?.full_name || 'Име не е налично'}
                        </CardTitle>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center gap-1 bg-yellow-400/10 px-2 py-1 rounded-full">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold text-sm">{lawyer.average_rating.toFixed(1)}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            ({lawyer.total_reviews} {lawyer.total_reviews === 1 ? 'отзив' : 'отзива'})
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4 relative z-10">
                    {lawyer.experience_years && (
                      <div className="flex items-center gap-2 text-sm">
                        <div className="p-1.5 rounded-lg bg-primary/10">
                          <Briefcase className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-medium">{lawyer.experience_years} години опит</span>
                      </div>
                     )}

                    {lawyer.consultation_fee && (
                      <div className="flex items-center gap-2 text-sm">
                        <div className="p-1.5 rounded-lg bg-green-500/10">
                          <DollarSign className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </div>
                        <span className="font-medium">{lawyer.consultation_fee} лв / консултация</span>
                      </div>
                    )}
                     
                    {lawyer.regions.length > 0 && (
                      <div className="flex items-start gap-2">
                        <div className="p-1.5 rounded-lg bg-primary/10 mt-0.5">
                          <MapPin className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {lawyer.regions.slice(0, 2).map(region => (
                            <Badge key={region} variant="secondary" className="text-xs font-medium hover:bg-secondary/80">
                              {region}
                            </Badge>
                          ))}
                          {lawyer.regions.length > 2 && (
                            <Badge variant="secondary" className="text-xs font-medium">
                              +{lawyer.regions.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                    
                    {lawyer.specializations.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {lawyer.specializations.slice(0, 3).map(spec => (
                          <Badge key={spec} variant="outline" className="text-xs font-medium border-primary/20 hover:border-primary/40 transition-colors">
                            {spec}
                          </Badge>
                        ))}
                        {lawyer.specializations.length > 3 && (
                          <Badge variant="outline" className="text-xs font-medium border-primary/20">
                            +{lawyer.specializations.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                    
                    {lawyer.bio && (
                      <CardDescription className="line-clamp-2 text-sm leading-relaxed">
                        {lawyer.bio}
                      </CardDescription>
                    )}
                    
                    {/* View profile indicator */}
                    <div className="pt-2 flex items-center gap-2 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                      <span>Виж профил</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Lawyers;
