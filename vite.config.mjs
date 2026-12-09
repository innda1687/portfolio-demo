// Лише для Storybook (сайт збирає Next).
// Без цього Storybook копіює public/ сам у себе й падає з ERR_FS_CP_EINVAL.
const config = { publicDir: false };

export default config;
