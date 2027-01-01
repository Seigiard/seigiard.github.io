import type { ImageMetadata } from "astro";
import guide from "../assets/cases/guidetoiceland-com.webp";
import workshop from "../assets/cases/workshoptab-wizard.webp";
import safe from "../assets/cases/safe-app.webp";
import dtco from "../assets/cases/dtco-configurator.webp";
import shoe from "../assets/cases/shoecarnival-com.webp";
import venus from "../assets/cases/venus-com.webp";
import annie from "../assets/cases/annieselke-com.webp";

interface Project {
    href: string;
    lang: "en" | "ru";
    name: string;
    image: ImageMetadata;
    description: string;
}

export function projects(en: boolean): Project[] {
    return [
        {
            href: "/projects/guidetoiceland-com/",
            lang: "en",
            name: "Guide to Iceland",
            image: guide,
            description: en
                ? "I designed a phased migration from PHP to React so the travel site could keep running while we moved it page by page."
                : "Спроектировал постепенный переход туристического сервиса с PHP на React. Пока команда переносила страницы, обе версии сайта работали параллельно.",
        },
        {
            href: "/projects/workshoptab-wizard/",
            lang: "ru",
            name: "WorkshopTab Wizard",
            image: workshop,
            description: en
                ? "I built a tool for prototyping truck inspection screens in a browser and exporting layouts for the Java app."
                : "Сделал конструктор экранов для проверки грузовиков. Команда собирала прототипы в браузере и экспортировала макеты для Java-приложения.",
        },
        {
            href: "/projects/safe-app/",
            lang: "ru",
            name: en ? "SAFE App" : "С-Е-Й-Ф",
            image: safe,
            description: en
                ? "Drivers use the app to record inspections, fuel purchases and accidents instead of filling out paper forms."
                : "Вместо бумажных бланков водитель заполняет на телефоне отчёт об осмотре машины, заправке или ДТП.",
        },
        {
            href: "/projects/dtco-configurator/",
            lang: "ru",
            name: en ? "DTCO Configurator" : "Конфигуратор DTCO",
            image: dtco,
            description: en
                ? "I designed the mobile interface for configuring digital tachographs over a wireless adapter."
                : "Спроектировал интерфейс для настройки цифровых тахографов с телефона через беспроводной адаптер.",
        },
        {
            href: "/projects/shoecarnival-com/",
            lang: "en",
            name: "Shoe Carnival",
            image: shoe,
            description: en
                ? "We cut page transitions on the mobile shoe store from six seconds to 500 ms."
                : "Команда сократила время перехода между страницами мобильного магазина обуви с 6 секунд до 500 мс.",
        },
        {
            href: "/projects/venus-com/",
            lang: "en",
            name: "Venus",
            image: venus,
            description: en
                ? "I led the mobile storefront team. Median largest contentful paint reached 500 ms."
                : "Руководил командой мобильного магазина одежды. Медианное время загрузки основного контента составило 500 мс.",
        },
        {
            href: "/projects/annieselke-com/",
            lang: "en",
            name: "Annie Selke",
            image: annie,
            description: en
                ? "A mobile home textiles store and a migration to Bloomreach for content management."
                : "Мобильная версия магазина домашнего текстиля и перенос управления контентом на Bloomreach.",
        },
    ];
}
