import { ENV } from '../config/env';
import type { DataSource } from './dataSource';
import { mockDataSource } from './mock/mockDataSource';

const sources: Record<typeof ENV.dataSource, DataSource> = {
  mock: mockDataSource,
};

/** 앱 전체가 사용하는 데이터 소스 (현재는 mock 만 존재) */
export const dataSource: DataSource = sources[ENV.dataSource];

export type { DataSource } from './dataSource';
