import { Link } from "react-router-dom";
import { Scale, Target, Users, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Scale className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">ЮристБГ</span>
          </Link>
          <Link to="/">
            <Button variant="ghost">Начало</Button>
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-16">
        {/* Hero */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 text-gradient-premium">
            За ЮристБГ
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Ние сме иновативна платформа, която променя начина, по който хората в България
            намират и се свързват с професионални адвокати.
          </p>
        </div>

        {/* Mission */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="card-premium border-primary/20">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Target className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-3xl font-display font-bold mb-4">Нашата Мисия</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Да направим правната помощ достъпна, прозрачна и ефективна за всеки българин.
                Вярваме, че качествените правни услуги не трябва да бъдат привилегия, а право,
                достъпно за всички.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-display font-bold text-center mb-12">Нашите Ценности</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="card-premium">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Прозрачност</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ясни цени, реални отзиви и пълна информация за всеки адвокат. Без скрити такси
                  или изненади.
                </p>
              </CardContent>
            </Card>

            <Card className="card-premium">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Качество</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Само верифицирани и лицензирани адвокати с доказан опит и професионализъм.
                </p>
              </CardContent>
            </Card>

            <Card className="card-premium">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-3">Грижа</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Винаги на страната на потребителя с отлична поддръжка и удобна платформа.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Story */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-display font-bold mb-6">Нашата История</h2>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              ЮристБГ беше създадена през 2025 г. с визия да улесни достъпа до качествени правни
              услуги за всеки български гражданин. Видяхме, че много хора срещат трудности при
              намирането на подходящ адвокат - процесът е бавен, неясен и често стресиращ.
            </p>
            <p>
              Нашата платформа променя това. Събрахме стотици професионални адвокати от цялата
              страна на едно място, където клиентите могат лесно да търсят, сравняват и се свързват
              с правния специалист, от който се нуждаят.
            </p>
            <p>
              Днес обслужваме хиляди клиенти и адвокати, като продължаваме да работим за по-добра,
              по-достъпна и по-ефективна правна система за всички.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <Link to="/lawyers">
              <Button size="lg" className="px-8">
                Намерете Адвокат
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="px-8">
                Свържете се с нас
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
