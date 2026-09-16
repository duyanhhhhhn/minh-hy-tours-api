import 'dotenv/config';
import { DataSource } from 'typeorm';
import configuration from 'config/configuration';

const config = configuration();

export default new DataSource({
  ...config.database,
  synchronize: false,
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
});
