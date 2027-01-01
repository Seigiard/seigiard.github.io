// ProjectIndex inlines this file with ?raw, so browsers must be able to parse it without TypeScript.
if (typeof document !== "undefined") {
    const list = document.querySelector(".sample .catalogue");
    const template = document.querySelector(".project-pool");

    if (list instanceof HTMLElement && template instanceof HTMLTemplateElement) {
        const pool = [...template.content.children];
        const pair = [];

        while (pair.length < 2 && pool.length) {
            const index = Math.floor(Math.random() * pool.length);
            const [card] = pool.splice(index, 1);

            if (card) pair.push(card);
        }

        const firstImage = pair[0]?.querySelector("img");

        pair.forEach((card, index) => {
            const image = card.querySelector("img");

            if (image instanceof HTMLImageElement) {
                image.sizes =
                    index === 0
                        ? "(max-width: 43rem) 90vw, (max-width: 58rem) 46vw, min(55vw, 52rem)"
                        : "(max-width: 43rem) 90vw, (max-width: 58rem) 46vw, min(36vw, 35rem)";
            }
        });

        if (firstImage instanceof HTMLImageElement && matchMedia("(max-width: 48rem)").matches) {
            firstImage.setAttribute("loading", "eager");
            firstImage.setAttribute("fetchpriority", "high");
        }

        list.replaceChildren(...pair);
    }
}
