import { Link } from "react-router-dom";
import { Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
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

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-display font-bold mb-4 text-gradient-premium">
            Често Задавани Въпроси
          </h1>
          <p className="text-xl text-muted-foreground">
            Всичко, което трябва да знаете за ЮристБГ
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="item-1" className="card-premium border rounded-xl px-6">
            <AccordionTrigger className="text-lg font-semibold">
              Безплатна ли е платформата за клиенти?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Да, ЮристБГ е напълно безплатна за клиенти. Можете да търсите адвокати, да четете отзиви,
              да си запазвате часове и да се свързвате с юристи без никакви такси. Плащате само за
              консултацията директно на адвоката според неговата тарифа.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="card-premium border rounded-xl px-6">
            <AccordionTrigger className="text-lg font-semibold">
              Как работи резервацията на час?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              След като намерите подходящ адвокат, можете да запазите час директно през профила му.
              Изберете дата, час и тип на срещата (онлайн или на място). Адвокатът ще получи известие
              и ще потвърди резервацията ви. Ще получите имейл с потвърждение и детайли за срещата.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="card-premium border rounded-xl px-6">
            <AccordionTrigger className="text-lg font-semibold">
              Как се верифицират адвокатите?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Всички адвокати преминават през процес на верификация, където проверяваме техните
              професионални лицензи и квалификации. Приемаме само лицензирани адвокати с активна
              практика в България.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="card-premium border rounded-xl px-6">
            <AccordionTrigger className="text-lg font-semibold">
              Какви са таксите за консултация?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Таксите варират между 50 и 300+ лева в зависимост от опита и специализацията на адвоката.
              Всеки адвокат определя своята тарифа, която е ясно посочена в неговия профил. Можете да
              филтрирате по ценови диапазон при търсенето.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="card-premium border rounded-xl px-6">
            <AccordionTrigger className="text-lg font-semibold">
              Мога ли да анулирам запазен час?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Можете да анулирате часа до 24 часа преди срещата без такси. За по-късна анулация,
              моля свържете се директно с адвоката. Препоръчваме да уведомите адвоката възможно
              най-рано, ако имате нужда от промяна.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6" className="card-premium border rounded-xl px-6">
            <AccordionTrigger className="text-lg font-semibold">
              Как работят онлайн консултациите?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Онлайн консултациите се провеждат чрез видео разговор. След потвърждение на часа,
              адвокатът ще ви изпрати линк за видео среща. Уверете се, че имате стабилна интернет
              връзка и работеща камера за срещата.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7" className="card-premium border rounded-xl px-6">
            <AccordionTrigger className="text-lg font-semibold">
              Как мога да оставя отзив?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              След приключване на консултацията, можете да оставите отзив от профила на адвоката.
              Оценете услугата с 1-5 звезди и споделете вашия опит. Вашият отзив помага на други
              клиенти да вземат информирано решение.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-8" className="card-premium border rounded-xl px-6">
            <AccordionTrigger className="text-lg font-semibold">
              Как се присъединя като адвокат?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Кликнете на "Регистрирай се като Адвокат", попълнете формата с вашите данни и
              професионални квалификации. След одобрение от нашия екип, ще получите достъп до вашия
              профил и ще можете да приемате клиенти.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Не намирате отговор на вашия въпрос?</p>
          <Link to="/contact">
            <Button size="lg">Свържете се с нас</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
