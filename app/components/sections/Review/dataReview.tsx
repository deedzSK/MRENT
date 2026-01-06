export interface ReviewItem {
  id: number;
  company: string;
  name: string;
  position: string;
  department: string;
  text: React.ReactNode;
  image: string;
}

export const reviews: ReviewItem[] = [
  {
    id: 1,
    company: "Шоколадница",
    name: "Чистяков Марк",
    position: "Начальник управления",
    department: "Управление эксплуатации и развития ИТ-сервисов",
    text: (
      <>
        Мы обратились к mrnet, поскольку нам было
        <br className="hidden md:block" /> необходимо обеспечить стабильный
        сигнал для
        <br className="hidden md:block" /> видеонаблюдения, эквайринга и работы
        кафе
        <br /> в проблемных точках. Сотрудники компании предложили
        <br className="hidden md:block" /> отличное решение: разделить сигнал на
        офис и зал, что
        <br className="hidden md:block" /> повысило качество и
        отказоустойчивость. Сейчас
        <br className="hidden md:block" /> мультироутеры mrnet стали основным
        интернет-каналом
        <br className="hidden md:block" /> в некоторых точках,
        <br className="block md:hidden" /> а в других локациях mrnet
        <br className="hidden md:block" /> рассматривается в качестве резервного
        канала для
        <br className="hidden md:block" /> надежности. На наш взгляд, ребята
        предлагают
        <br className="hidden md:block" /> инновационный подход к управлению
        сетью, позволяя
        <br className="hidden md:block" /> оперативно реагировать на любые сбои
        и проблемы.
        <br className="hidden md:block" /> Мы особенно ценим скорость поддержки
        и возможность
        <br className="hidden md:block" /> удалённого контроля всех устройств
        через единый
        <br className="hidden md:block" /> личный кабинет. Такой уровень сервиса
        стал
        <br className="hidden md:block" /> ключевым фактором в обеспечении
        бесперебойной
        <br className="hidden md:block" /> работы наших торговых точек, а также
        повысил
        <br className="hidden md:block" /> удобство работы сотрудников и
        экономию времени.
        <br className="hidden md:block" /> В целом, сотрудничество с mrnet
        оказалось
        <br className="hidden md:block" /> практичным, надёжным и выгодным для
        нашего бизнеса.
      </>
    ),
    image: "/images/mainBlue.png",
  },
  {
    id: 2,
    company: "Ермолино",
    name: "Тараканов Михаил",
    position: "Руководитель",
    department: "СИТ АО «Подмосковье»",
    text: (
      <>
        У нас много торговых точек, и стабильный интернет —
        <br className="hidden md:block" /> постоянная проблема. Мы пробовали
        разные решения,
        <br className="hidden md:block" /> но это только усложняло ситуацию,
        добавляя путаницу
        <br className="hidden md:block" /> со счетами с увеличением количества
        контрагентов.
        <br className="hidden md:block" /> С mrnet мы смогли упорядочить
        документооборот
        <br className="hidden md:block" /> и организовать управление
        оборудованием в одном
        <br className="hidden md:block" /> удобном личном кабинете. Оперативная
        техническая
        <br className="hidden md:block" /> поддержка стала для нас надежным
        помощником.
        <br className="hidden md:block" /> Теперь более 150 наших точек продаж
        используют
        <br className="hidden md:block" /> mrnet как основной канал связи, и это
        только начало!
      </>
    ),
    image: "/images/mainBlue.png",
  },
  {
    id: 3,
    company: "Аптеки 36,6",
    name: "Константин Старцев",
    position: "",
    department: "",
    text: (
      <>
        Когда бизнес расширяется, особенно важна скорость
        <br className="hidden md:block" /> партнёров и готовность помочь. Когда
        у провайдера
        <br className="hidden md:block" /> в Великом Новгороде случилась авария,
        mrnet
        <br className="hidden md:block" /> за несколько часов доставили
        мультироутер и удаленно
        <br className="hidden md:block" /> настроили соединение в 8 из 12 наших
        аптек. Удобство
        <br className="hidden md:block" /> подключения, возможность удаленного
        контроля всех
        <br className="hidden md:block" /> точек из одного кабинета и реактивная
        поддержка
        <br className="hidden md:block" /> в telegram — важные преимущества
        mrnet!
      </>
    ),
    image: "/images/mainBlue.png",
  },
  {
    id: 4,
    company: "Шоколадница",
    name: "Чистяков Марк",
    position: "Начальник управления",
    department: "Управление эксплуатации и развития ИТ-сервисов",
    text: (
      <>
        Мы обратились к mrnet, поскольку нам было
        <br className="hidden md:block" /> необходимо обеспечить стабильный
        сигнал для
        <br className="hidden md:block" /> видеонаблюдения, эквайринга и работы
        кафе
        <br /> в проблемных точках. Сотрудники компании предложили
        <br className="hidden md:block" /> отличное решение: разделить сигнал на
        офис и зал, что
        <br className="hidden md:block" /> повысило качество и
        отказоустойчивость. Сейчас
        <br className="hidden md:block" /> мультироутеры mrnet стали основным
        интернет-каналом
        <br className="hidden md:block" /> в некоторых точках,
        <br className="block md:hidden" /> а в других локациях mrnet
        <br className="hidden md:block" /> рассматривается в качестве резервного
        канала для
        <br className="hidden md:block" /> надежности. На наш взгляд, ребята
        предлагают
        <br className="hidden md:block" /> инновационный подход к управлению
        сетью, позволяя
        <br className="hidden md:block" /> оперативно реагировать на любые сбои
        и проблемы.
      </>
    ),
    image: "/images/mainBlue.png",
  },
  {
    id: 5,
    company: "Ермолино",
    name: "Тараканов Михаил",
    position: "Руководитель",
    department: "СИТ АО «Подмосковье»",
    text: (
      <>
        У нас много торговых точек, и стабильный интернет —
        <br className="hidden md:block" /> постоянная проблема. Мы пробовали
        разные решения,
        <br className="hidden md:block" /> но это только усложняло ситуацию,
        добавляя путаницу
        <br className="hidden md:block" /> со счетами с увеличением количества
        контрагентов.
        <br className="hidden md:block" /> С mrnet мы смогли упорядочить
        документооборот
        <br className="hidden md:block" /> и организовать управление
        оборудованием в одном
        <br className="hidden md:block" /> удобном личном кабинете. Оперативная
        техническая
        <br className="hidden md:block" /> поддержка стала для нас надежным
        помощником.
        <br className="hidden md:block" /> Теперь более 150 наших точек продаж
        используют
        <br className="hidden md:block" /> mrnet как основной канал связи, и это
        только начало!
      </>
    ),
    image: "/images/mainBlue.png",
  },
  {
    id: 6,
    company: "Аптеки 36,6",
    name: "Константин Старцев",
    position: "",
    department: "",
    text: (
      <>
        Когда бизнес расширяется, особенно важна скорость
        <br className="hidden md:block" /> партнёров и готовность помочь. Когда
        у провайдера
        <br className="hidden md:block" /> в Великом Новгороде случилась авария,
        mrnet
        <br className="hidden md:block" /> за несколько часов доставили
        мультироутер и удаленно
        <br className="hidden md:block" /> настроили соединение в 8 из 12 наших
        аптек. Удобство
        <br className="hidden md:block" /> подключения, возможность удаленного
        контроля всех
        <br className="hidden md:block" /> точек из одного кабинета и реактивная
        поддержка
        <br className="hidden md:block" /> в telegram — важные преимущества
        mrnet!
      </>
    ),
    image: "/images/mainBlue.png",
  },
];
