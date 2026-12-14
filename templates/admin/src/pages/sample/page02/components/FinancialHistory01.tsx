import { queryKeys } from "@/api/queryKeys";
import { sampleApi } from "@/api/services/sampleApi";
import type { DataRow } from "@kosme/common";
import { CommonGrid, Flex, type CommonColDef } from "@kosme/common/components";
import { useApiQuery } from "@kosme/common/hooks";
import MilestonePayment from "./MilestonePayment";

export default function FinancialHistory01() {
  const { data, isLoading } = useApiQuery({
    queryKey: queryKeys.sample.list3(),
    queryFn: () => sampleApi.getList3(),
  });

  const columnDefs: CommonColDef<DataRow>[] = [
    {
      field: "year",
      headerName: "연도",
    },
    {
      field: "totalAssets",
      headerName: "자산총계",
      dataType: "number",
    },
    {
      field: "totalEquity",
      headerName: "자본총계",
      dataType: "number",
    },
    {
      field: "totalLiabilities",
      headerName: "부채총계",
      dataType: "number",
    },
    {
      field: "debtRatio",
      headerName: "부채비율",
      dataType: "number",
    },
    {
      field: "sales",
      headerName: "매출액",
      dataType: "number",
    },
    {
      field: "operatingProfit",
      headerName: "영업이익",
      dataType: "number",
    },
    {
      field: "operatingProfitRate",
      headerName: "영업이익율",
      dataType: "number",
    },
    {
      field: "netIncome",
      headerName: "당기순이익",
      dataType: "number",
    },
    {
      field: "netIncomeRate",
      headerName: "당기순이익율",
      dataType: "number",
    },
    {
      field: "employeeCount",
      headerName: "종업원수",
      dataType: "number",
    },
    {
      field: "exportAmount",
      headerName: "수출금액(천달러)",
      dataType: "number",
    },
  ];

  return (
    <div>
      <Flex justify="flex-end">(천원, 명, USD)</Flex>
      <CommonGrid
        rowData={data?.data || []}
        columnDefs={columnDefs}
        loading={isLoading}
        showRowNumber={true}
        height={300}
      ></CommonGrid>
      <div style={{ height: 15 }}></div>
      <MilestonePayment />
    </div>
  );
}
