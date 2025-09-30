import { Link } from "react-router-dom";
import { Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

const Terms = () => {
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
          Общи Условия
        </h1>
        <p className="text-muted-foreground mb-8">Последна актуализация: Септември 2025</p>

        <div className="space-y-8 text-foreground/90 leading-relaxed">
          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">1. Приемане на условията</h2>
            <p>
              Чрез достъп и използване на платформата ЮристБГ, вие се съгласявате да спазвате тези
              общи условия. Ако не се съгласявате с тези условия, моля не използвайте платформата.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">2. Описание на услугата</h2>
            <p>
              ЮристБГ е онлайн платформа, която свързва клиенти с лицензирани адвокати в България.
              Ние предоставяме средата за контакт, но не сме страна в правоотношенията между клиенти
              и адвокати.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">3. Регистрация на акаунт</h2>
            <p className="mb-3">При регистрация вие се задължавате да:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Предоставите точна и актуална информация</li>
              <li>Поддържате сигурността на вашата парола</li>
              <li>Уведомявате ни незабавно за неоторизиран достъп</li>
              <li>Поемате отговорност за всички действия под вашия акаунт</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">4. За адвокати</h2>
            <p className="mb-3">Адвокатите, регистрирани в платформата:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Трябва да притежават валиден адвокатски лиценз в България</li>
              <li>Носят отговорност за предоставяните от тях правни консултации</li>
              <li>Определят собствените си тарифи и условия</li>
              <li>Се задължават да отговарят професионално и етично</li>
              <li>Трябва да поддържат актуална информация в профила си</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">5. За клиенти</h2>
            <p className="mb-3">Клиентите се задължават да:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Предоставят точна информация за своя случай</li>
              <li>Спазват договорените часове за консултации</li>
              <li>Плащат договорените такси директно на адвоката</li>
              <li>Уведомяват за отмяна поне 24 часа предварително</li>
              <li>Оставят честни и коректни отзиви</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">6. Плащания и такси</h2>
            <p>
              Платформата ЮристБГ е безплатна за клиенти. Таксите за правни консултации се уговарят
              и плащат директно между клиента и адвоката. ЮристБГ не участва в финансовите транзакции
              и не носи отговорност за разплащанията.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">7. Отзиви и рейтинги</h2>
            <p>
              Отзивите трябва да бъдат честни и базирани на реален опит. ЮристБГ си запазва правото
              да премахва отзиви, които са обидни, невярни или нарушават тези условия.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">8. Ограничение на отговорност</h2>
            <p>
              ЮристБГ не носи отговорност за качеството на правните консултации, действията или
              бездействията на адвокатите, или за резултатите от правни процедури. Отношенията между
              клиенти и адвокати са независими договорни отношения.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">9. Прекратяване</h2>
            <p>
              Ние си запазваме правото да прекратим или спрем достъпа ви до платформата по всяко време,
              без предизвестие, за нарушение на тези условия или по други причини, които считаме за
              необходими.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">10. Приложимо право</h2>
            <p>
              Тези условия се уреждат от законите на Република България. Всякакви спорове, произтичащи
              от използването на платформата, ще бъдат разрешавани от компетентните български съдилища.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-4">11. Контакт</h2>
            <p>
              За въпроси относно тези общи условия, моля свържете се с нас на:
              <a href="mailto:legal@yuristbg.com" className="text-primary hover:underline ml-1">
                legal@yuristbg.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
