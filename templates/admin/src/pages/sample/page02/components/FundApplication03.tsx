import { Tabs, type TabsProps } from "@kosme/common/components";
import { lazy } from "react";

const FinancialHistory01 = lazy(() => import("./FinancialHistory01"));

export default function FundApplication03() {
  const items: TabsProps["items"] = [
    {
      key: "TAB01",
      label: "업체 세부정보",
      children: <FinancialHistory01 />,
    },
    {
      key: "TAB02",
      label: "진단신청내역",
      children: <FinancialHistory01 />,
    },
    {
      key: "TAB03",
      label: "자금신청내역",
      children: <FinancialHistory01 />,
    },
  ];

  return (
    <Tabs defaultActiveKey="TAB01" items={items} type="card" size="medium" />
  );
}
