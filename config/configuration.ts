// src/config/configuration.ts
import type { MysqlConnectionOptions } from 'typeorm/driver/mysql/MysqlConnectionOptions';

type AppConfig = {
  port: number;
  database: MysqlConnectionOptions;
};

export default (): AppConfig => ({
  port: parseInt(process.env.APP_PORT ?? '3000', 10),
  database: {
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT ?? '3306', 10),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'minh_hy_travel',
    synchronize: process.env.DB_SYNCHRONIZE === 'true',
    // Tự động quét và load tất cả các file có đuôi .entity.ts
    entities: [__dirname + '/../**/*.entity.{js,ts}'],
  },
});