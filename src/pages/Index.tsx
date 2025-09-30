import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Search, Scale, Shield, Star, Users, TrendingUp, UserCheck, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-legal.jpg";
import { supabase } from "@/integrations/supabase/client";

const SPECIALIZATIONS = [
  "Наказателно право",
  "Гражданско право",
  "Търговско право",
  "Трудово право",
  "Семейно право",
  "Административно право",
  "Данъчно право",
  "Имотно право",
];

const REGIONS = [
  "София",
  "Пловдив",
  "Варна",
  "Бургас",
  "Русе",
  "Стара Загора",
  "Плевен",
  "Благоевград",
];


import Footer from "@/components/Footer";

const Index = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedTariff, setSelectedTariff] = useState("");
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalLawyers: 0,
    dailyConsultations: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { count: usersCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('user_type', 'client');
      
      const { count: lawyersCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('user_type', 'lawyer');
      
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const { count: consultationsCount } = await supabase
        .from('appointments')
        .select('*', { count: 'exact', head: true })
        .gte('appointment_date', today.toISOString());

      setStats({
        totalUsers: usersCount || 0,
        totalLawyers: lawyersCount || 0,
        dailyConsultations: consultationsCount || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (selectedSpecialization) params.set("specialization", selectedSpecialization);
    if (selectedRegion) params.set("region", selectedRegion);
    if (selectedTariff) params.set("tariff", selectedTariff);
    navigate(`/lawyers?${params.toString()}`);
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Scale className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">ЮристБГ</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/lawyers">
              <Button variant="ghost">Търси Юристи</Button>
            </Link>
            <Link to="/about">
              <Button variant="ghost">За Нас</Button>
            </Link>
            <Link to="/faq">
              <Button variant="ghost">Въпроси</Button>
            </Link>
            <Link to="/auth">
              <Button variant="outline">Вход</Button>
            </Link>
            <Link to="/auth?type=signup">
              <Button>Регистрация</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section with Search */}
      <section className="relative py-24 lg:py-40 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-[0.07]"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Доверена платформа от над 10,000 клиенти</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-gradient-premium leading-tight animate-fade-up">
              Намерете Вашия Адвокат в България
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Свържете се с професионални юристи във вашия регион. Безплатно за клиенти. Прозрачно и сигурно.
            </p>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-6xl mx-auto bg-white rounded-3xl p-8 shadow-2xl border-2 border-primary/10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <div className="grid md:grid-cols-12 gap-5">
                <div className="md:col-span-4">
                  <div className="relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                    <Input
                      placeholder="Търсене по име..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-14 h-16 text-lg border-2 border-input focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
                    />
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <select
                    className="w-full h-16 px-5 text-base rounded-xl border-2 border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                    value={selectedSpecialization}
                    onChange={(e) => setSelectedSpecialization(e.target.value)}
                  >
                    <option value="">Специализация</option>
                    {SPECIALIZATIONS.map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <select
                    className="w-full h-16 px-5 text-base rounded-xl border-2 border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                  >
                    <option value="">Регион</option>
                    {REGIONS.map(region => (
                      <option key={region} value={region}>{region}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <select
                    className="w-full h-16 px-5 text-base rounded-xl border-2 border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-medium"
                    value={selectedTariff}
                    onChange={(e) => setSelectedTariff(e.target.value)}
                  >
                    <option value="">Тарифи</option>
                    <option value="50-100">50-100 лв</option>
                    <option value="100-150">100-150 лв</option>
                    <option value="150-200">150-200 лв</option>
                    <option value="200-300">200-300 лв</option>
                    <option value="300+">Над 300 лв</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <Button type="submit" size="lg" className="w-full h-16 text-lg font-semibold elegant-shadow hover:scale-105 transition-transform rounded-xl">
                    <Search className="mr-2 h-6 w-6" />
                    Търси
                  </Button>
                </div>
              </div>
            </form>

            {/* Statistics */}
            <div className="max-w-6xl mx-auto mt-12 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="card-premium bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                  <div className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
                      <UserCheck className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-4xl font-display font-bold mb-2 text-primary">
                      {stats.totalUsers.toLocaleString()}
                    </div>
                    <div className="text-base font-medium text-primary/70">
                      Активни клиенти
                    </div>
                  </div>
                </Card>

                <Card className="card-premium bg-gradient-to-br from-primary/10 to-primary/20 border-primary/30">
                  <div className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-4">
                      <Scale className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-4xl font-display font-bold mb-2 text-primary">
                      {stats.totalLawyers.toLocaleString()}
                    </div>
                    <div className="text-base font-medium text-primary/80">
                      Регистрирани адвокати
                    </div>
                  </div>
                </Card>

                <Card className="card-premium bg-gradient-to-br from-primary/5 to-primary/15 border-primary/25">
                  <div className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/15 mb-4">
                      <Calendar className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-4xl font-display font-bold mb-2 text-primary">
                      {stats.dailyConsultations.toLocaleString()}
                    </div>
                    <div className="text-base font-medium text-primary/70">
                      Консултации днес
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/lawyers">
                <Button size="lg" variant="outline" className="text-base px-8 py-6 hover:scale-105 transition-transform">
                  Виж всички адвокати
                </Button>
              </Link>
              <Link to="/auth?type=signup&userType=lawyer">
                <Button size="lg" variant="ghost" className="text-base px-8 py-6 hover:scale-105 transition-transform">
                  Регистрирай се като Адвокат
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Защо ЮристБГ?</h2>
            <p className="text-lg text-muted-foreground">Най-доверената платформа за правни консултации в България</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 card-premium border-primary/10 bg-gradient-to-br from-card to-card/50 group hover:scale-105 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-3">Безплатно за Клиенти</h3>
              <p className="text-muted-foreground leading-relaxed">
                Търсете и свързвайте се с адвокати без такси. Платформата е напълно безплатна за ползване от клиенти.
              </p>
            </Card>
            
            <Card className="p-8 card-premium border-primary/10 bg-gradient-to-br from-card to-card/50 group hover:scale-105 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-3">Рейтинги и Отзиви</h3>
              <p className="text-muted-foreground leading-relaxed">
                Прочетете отзиви от реални клиенти и вземете информирано решение за избора на вашия адвокат.
              </p>
            </Card>
            
            <Card className="p-8 card-premium border-primary/10 bg-gradient-to-br from-card to-card/50 group hover:scale-105 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-semibold mb-3">Верифицирани Професионалисти</h3>
              <p className="text-muted-foreground leading-relaxed">
                Всички адвокати в платформата са верифицирани професионалисти с актуални лицензи.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Как Работи?</h2>
            <p className="text-lg text-muted-foreground">Три лесни стъпки до вашия адвокат</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            <div className="text-center group">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <span className="text-3xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-2xl font-display font-semibold mb-3">Търсете</h3>
              <p className="text-muted-foreground leading-relaxed text-base">
                Използвайте нашите интелигентни филтри за регион, специализация, рейтинг и цена за да намерите перфектния адвокат
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <span className="text-3xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-2xl font-display font-semibold mb-3">Свържете се</h3>
              <p className="text-muted-foreground leading-relaxed text-base">
                Прегледайте подробни профили, реални отзиви от клиенти и свържете се директно чрез съобщения или насрочете среща
              </p>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <span className="text-3xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-2xl font-display font-semibold mb-3">Получете Помощ</h3>
              <p className="text-muted-foreground leading-relaxed text-base">
                Работете директно с вашия избран адвокат за професионално решаване на вашия правен въпрос или казус
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Какво Казват Нашите Клиенти</h2>
            <p className="text-lg text-muted-foreground">Хиляди доволни клиенти са намерили своя адвокат</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="card-premium p-8 bg-gradient-to-br from-card to-card/50 border-primary/10">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "Открих перфектния адвокат за моя случай за само 10 минути. Платформата е невероятно лесна за използване и всички адвокати са високо квалифицирани."
              </p>
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">МП</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">Мария Петрова</p>
                  <p className="text-sm text-muted-foreground">София</p>
                </div>
              </div>
            </Card>

            <Card className="card-premium p-8 bg-gradient-to-br from-card to-card/50 border-primary/10">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "Изключително професионална платформа. Намерих специалист по трудово право с отлични отзиви. Процесът беше бърз и ефективен."
              </p>
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">ИД</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">Иван Димитров</p>
                  <p className="text-sm text-muted-foreground">Пловдив</p>
                </div>
              </div>
            </Card>

            <Card className="card-premium p-8 bg-gradient-to-br from-card to-card/50 border-primary/10">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "Като адвокат, тази платформа ми помогна да достигна до много нови клиенти. Изключително добре организирана и удобна за използване."
              </p>
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">ЕГ</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">Елена Георгиева</p>
                  <p className="text-sm text-muted-foreground">Адвокат, Варна</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 bg-gradient-to-r from-primary via-primary-glow to-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm mb-6">
              <TrendingUp className="h-10 w-10" />
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Готови да намерите вашия адвокат?
            </h2>
            <p className="text-xl md:text-2xl mb-10 opacity-95 max-w-2xl mx-auto leading-relaxed">
              Присъединете се към хиляди доволни клиенти, които са намерили правната помощ, от която се нуждаят.
            </p>
            <Link to="/lawyers">
              <Button size="lg" variant="secondary" className="text-lg px-10 py-7 hover:scale-105 transition-transform shadow-2xl">
                Започнете Сега
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
