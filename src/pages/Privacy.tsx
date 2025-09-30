import { Link } from "react-router-dom";
import { Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

const Privacy = () => {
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
        <h1 className="text-5xl font-display font-bold mb-4 text-gradient-premium">
          Политика за Поверителност
        </h1>
        <p className="text-muted-foreground mb-8">Последна актуализация: Септември 2025</p>

        <div className="space-y-8 text-foreground/90 leading-relaxed">
          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">1. Обща информация</h2>
            <p>
              ЮристБГ ("ние", "нас", "наш") зачита вашата поверителност и се ангажира да защитава
              личните ви данни. Тази политика за поверителност ви информира как събираме, използваме
              и защитаваме вашата информация, когато използвате нашата платформа.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">2. Събирани данни</h2>
            <p className="mb-3">Ние събираме следните категории данни:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Лична информация: име, имейл адрес, телефонен номер</li>
              <li>Професионална информация за адвокати: образование, опит, лицензи, специализации</li>
              <li>Данни за използване: информация за това как използвате платформата</li>
              <li>Комуникация: съобщения между клиенти и адвокати, отзиви</li>
              <li>Технически данни: IP адрес, тип на браузър, данни за устройството</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">3. Използване на данните</h2>
            <p className="mb-3">Вашите данни използваме за:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Предоставяне и поддръжка на услугите на платформата</li>
              <li>Улесняване на връзката между клиенти и адвокати</li>
              <li>Подобряване на потребителското изживяване</li>
              <li>Изпращане на важни известия относно вашия акаунт</li>
              <li>Предотвратяване на измами и осигуряване на сигурност</li>
              <li>Спазване на законови изисквания</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">4. Защита на данните</h2>
            <p>
              Прилагаме подходящи технически и организационни мерки за защита на вашите лични данни
              от неоторизиран достъп, промяна, разкриване или унищожаване. Всички данни се прехвърлят
              криптирано през HTTPS.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">5. Споделяне на данни</h2>
            <p className="mb-3">
              Ние не продаваме вашите лични данни. Споделяме данни само когато:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Е необходимо за предоставяне на услугата (напр. между клиент и адвокат)</li>
              <li>Имаме вашето изрично съгласие</li>
              <li>Е изискано от закона</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">6. Вашите права</h2>
            <p className="mb-3">Вие имате право да:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Достъп до вашите лични данни</li>
              <li>Коригирате неточни данни</li>
              <li>Изтриете вашите данни</li>
              <li>Ограничите обработката на вашите данни</li>
              <li>Възразите срещу обработката на вашите данни</li>
              <li>Прехвърлите вашите данни</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">7. Бисквитки</h2>
            <p>
              Използваме бисквитки за подобряване на вашето изживяване. Можете да контролирате
              използването на бисквитки чрез настройките на вашия браузър.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">8. Промени в политиката</h2>
            <p>
              Може периодично да актуализираме тази политика за поверителност. Ще ви уведомим за
              всякакви промени чрез публикуване на новата политика на тази страница и актуализиране
              на датата "Последна актуализация".
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">9. Свържете се с нас</h2>
            <p className="mb-4">
              Ако имате въпроси относно тази политика за поверителност, моля свържете се с нас:
            </p>
            <div className="space-y-2 text-primary">
              <p>Имейл: privacy@yuristbg.com</p>
              <p>Телефон: +359 2 888 8888</p>
              <p>Адрес: бул. Витоша 1, София 1000, България</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
