// Базовый путь для статических ассетов. На GitHub Pages сайт отдаётся
// из /esk-logistika/, в dev — из корня.
export const BP = process.env.NODE_ENV === "production" ? "/esk-logistika" : "";

export const asset = (path: string) => `${BP}${path}`;
