import MysqlDialect from "xansql/dialect/Mysql";
import type { XansqlConfig } from "xansql";

const config: XansqlConfig = {
  dialect: MysqlDialect({
    host: process.env.DB_HOST ?? "localhost",
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "root",
    database: process.env.DB_NAME ?? "xanifly",
  }),
};

export default config;
