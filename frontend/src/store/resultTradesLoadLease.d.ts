// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export class ResultTradesLoadLease {
  begin(ownsLoading?: boolean): { loadingOwner: number | null; version: number };
  isCurrent(version: number): boolean;
  settle(version: number): boolean;
}
