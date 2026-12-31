export function postDate(body: string | undefined): string {
    const stamp = body?.match(/id="timestamp">\s*(\w+) (\d+)\w+, (\d{4})/);

    if (!stamp) {
        return "";
    }

    const date = new Date(`${stamp[1]} ${stamp[2]}, ${stamp[3]} UTC`);

    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

export function postTitle(heading: string | undefined, date: string, id: string): string {
    if (heading && heading !== "Vyskytla sa chyba.") return heading;

    return date
        ? new Date(date).toLocaleDateString("ru-RU", {
              dateStyle: "long",
              timeZone: "UTC",
          })
        : id;
}
