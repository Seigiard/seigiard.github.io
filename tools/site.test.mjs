import { expect, test } from "bun:test";

const articles = {
    "annieselke-com": 1,
    "dtco-configurator": 11,
    "guidetoiceland-com": 1,
    "safe-app": 1,
    "shoecarnival-com": 1,
    "venus-com": 1,
    "workshoptab-wizard": 5,
};

async function elements(file, selector, attributes) {
    const found = [];

    const rewriter = new HTMLRewriter().on(selector, {
        element(element) {
            found.push(attributes.map((attribute) => element.getAttribute(attribute)));
        },
    });

    await rewriter.transform(new Response(Bun.file(file))).text();

    return found;
}

test("case illustrations reserve the proportions of the original images", async () => {
    // #given
    const expected = Object.entries(articles).flatMap(([page, count]) =>
        Array.from({ length: count }, () => [page, true]),
    );

    // #when
    const actual = [];

    for (const page of Object.keys(articles)) {
        const found = await elements(`dist/projects/${page}/index.html`, "article.story img", [
            "src",
            "width",
            "height",
        ]);

        for (const [src, width, height] of found) {
            const imageUrl = new URL(src, "https://example.test");

            const image = await new Bun.Image(
                Bun.file(`dist${decodeURIComponent(imageUrl.pathname)}`),
            ).metadata();

            const w = Number(width);
            const h = Number(height);

            const correct =
                Number.isInteger(w) &&
                Number.isInteger(h) &&
                w > 0 &&
                h > 0 &&
                Math.abs((h * image.width) / w - image.height) <= 1;

            actual.push([page, correct]);
        }
    }

    // #then
    expect(actual).toEqual(expected);
});

test("Russian experience links go directly to the seven canonical project pages", async () => {
    // #given
    const expected = [
        "/projects/annieselke-com/",
        "/projects/dtco-configurator/",
        "/projects/guidetoiceland-com/",
        "/projects/safe-app/",
        "/projects/shoecarnival-com/",
        "/projects/venus-com/",
        "/projects/workshoptab-wizard/",
    ];

    // #when
    const links = await elements("dist/index.html", '#experience a[href^="/projects/"]', ["href"]);

    // #then
    expect(links.flat().sort()).toEqual(expected);
});
