interface EarlierProject {
    id: string;
    name: string;
    url?: string;
    lang?: "en";
    description: string;
}

type ProjectGroup =
    | { id: string; ru: string; items: EarlierProject[]; inline?: false }
    | { id: string; ru: string; items: Pick<EarlierProject, "id" | "name">[]; inline: true };

export const earlierProjects: ProjectGroup[] = [
    {
        id: "cloud-consulting",
        ru: "Cloud Consulting AS",
        items: [
            {
                id: "ncf-event-calendar",
                name: "NCF Event Calendar",
                lang: "en",
                description:
                    "Renovate UI\u00a0system of\u00a0web-app, built frontend part\u00a0of\u00a0service.",
            },
        ],
    },
    {
        id: "bandapart",
        ru: "BandApart",
        items: [
            {
                id: "enjoyme-ru",
                name: "enjoyme.ru",
                url: "http://enjoyme.ru/",
                description: "Верстал сайт в 2014–2015 годах.",
            },
            {
                id: "finedesigngroup-ru",
                name: "finedesigngroup.ru",
                url: "http://www.finedesigngroup.ru/",
                description: "Верстал сайт в 2014–2015 годах.",
            },
            {
                id: "yagoodza-ru",
                name: "Ягудза",
                url: "http://yagoodza.ru",
                description:
                    "При­ни­мал уча­стие в сов­мест­ной верст­ке пер­вой вер­сии Ягуд­зы, которую разрабатывал TurboMilk.",
            },
        ],
    },
    {
        id: "freelance",
        ru: "Фриланс",
        items: [
            {
                id: "pokupator-ru",
                name: "Покупатор",
                description: "Сервис групповых покупок. Верстка сайта. Недоступен.",
            },
            {
                id: "librissimo-ru",
                name: "Либриссимо",
                description: "Книжная полка и социальная сеть. Верстал сайт. Сервис закрыт.",
            },
            {
                id: "vsenavelcom-by",
                name: "vsenavelcom.by",
                description:
                    "Со­зда­вал са­мую первую вер­сию про­мо­сай­та «Все на Вел­ком», которая не сохранилась.",
            },
            {
                id: "lifehacker-ru",
                name: "lifehacker.ru",
                url: "http://lifehacker.ru",
                description:
                    "Работал над одной из первых версий сайта в 2011–2012 годах. С доработками она прослужила до 2013 года.",
            },
        ],
    },
    {
        id: "pet-project",
        ru: "Личные проекты",
        items: [
            {
                id: "keyboard-layout",
                name: "Раскладка для Mac",
                url: "https://github.com/Seigiard/keyboard-layout",
                description:
                    "Одна раскладка для английского, словацкого, русского, украинского и белорусского языков.",
            },
            {
                id: "znkmtr",
                name: "Знакомер",
                url: "https://seigiard.com/znkmtr/",
                description:
                    "Калькулятор подбирает размер шрифта для вывески по расстоянию, с которого её будут читать.",
            },
            {
                id: "bureau-school-rating",
                name: "Рейтинг студентов школы Бюро",
                url: "https://seigiard.com/bureau-school-rating/",
                description:
                    "График показывает, как менялись места студентов в рейтинге в 2017 году.",
            },
            {
                id: "beautypo-ls",
                name: "beauTypo-ls",
                url: "https://github.com/KarelWintersky/beauTypo-ls",
                description: "Типограф для текстов в Markdown на платформе LiveStreet.",
            },
        ],
    },
    {
        id: "insales",
        ru: "InSales",
        inline: true,
        items: [
            {
                id: "2gadgets-ru",
                name: "2gadgets.ru",
            },
            {
                id: "gembox-ru",
                name: "gembox.ru",
            },
            {
                id: "skladbrendov-ru",
                name: "skladbrendov.ru",
            },
            {
                id: "atlantic-shop-ru",
                name: "atlantic-shop.ru",
            },
        ],
    },
    {
        id: "artais",
        ru: "Artais",
        items: [
            {
                id: "polimaster-com",
                name: "polimaster.com",
                description: "Верстка и программирование. Уже недоступен.",
            },
            {
                id: "medisa-info",
                name: "medisa.info",
                url: "http://www.medisa.info",
                description:
                    "Инновационные биотехнологические препараты западных производителей. Верстка и программирование.",
            },
            {
                id: "veles-capital-ua",
                name: "veles-capital.ua",
                description: "Верстка и программирование. Уже недоступен.",
            },
            {
                id: "smartparts-by",
                name: "smartparts.by",
                description: "Верстка. Уже недоступен.",
            },
            {
                id: "group-in-ua",
                name: "group.in.ua",
                description: "Верстка и программирование. Уже недоступен.",
            },
            {
                id: "ego-in-ua",
                name: "ego.in.ua",
                description: "ООО «ЭГО». Верстка и программирование. Уже недоступен.",
            },
            {
                id: "brsm-nafta-com",
                name: "brsm-nafta.com",
                description:
                    "«БРСМ Нафта», национальная сеть автозаправочных комплексов. Первая версия сайта. Верстка и программирование. Уже недоступна.",
            },
            {
                id: "qff-org-au",
                name: "qff.org.au",
                description: "Старая версия. Верстка и программирование. Уже недоступен.",
            },
            {
                id: "hlb-com-ua",
                name: "hlb.com.ua",
                description: "Первая и вторая версии. Верстка и программирование. Уже недоступен.",
            },
            {
                id: "consulting-ua",
                name: "consulting.ua",
                url: "http://www.consulting.ua",
                description: "Работал над первой и второй версиями сайта.",
            },
            {
                id: "pspaudit-com-ua",
                name: "pspaudit.com.ua",
                description: "Первая и вторая версии. Верстка и программирование. Уже недоступны.",
            },
            {
                id: "sova-ua",
                name: "sova.ua",
                description: "Первая версия сайта. Верстка и программирование. Уже недоступны.",
            },
            {
                id: "p-p-ua",
                name: "p-p.ua",
                description: "Первая и вторая версии. Верстка и программирование. Уже недоступны.",
            },
            {
                id: "ocenka-kiev-ua",
                name: "ocenka.kiev.ua",
                description:
                    "Сайт для ООО «Но­тин­гем Ха­уз». Первая версия сайта. Верстка и программирование. Уже недоступна.",
            },
            {
                id: "k-team-com-ua",
                name: "k-team.com.ua",
                description:
                    "Юри­ди­че­ская фир­ма Ком­пе­тенц Тим. Первая версия сайта. Верстка и программирование. Уже недоступна.",
            },
        ],
    },
];
