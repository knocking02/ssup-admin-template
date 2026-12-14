import { Tabs, type TabsProps } from "@kosme/common/components";
import { lazy } from "react";

const PendingTab = lazy(() => import("./components/PendingTab"));

export default function SamplePage02() {
  const items: TabsProps["items"] = [
    {
      key: "pending",
      label: "처리대기(13)",
      children: <PendingTab title="처리대기" />,
    },
    {
      key: "monitoring",
      label: "준법 모니터링(4)",
      children: <PendingTab title="준법 모니터링" />,
    },
    {
      key: "notification",
      label: "기일알림(1)",
      children: <PendingTab title="기일알림" />,
    },
  ];

  return (
    <div className="kosme-page">
      <Tabs defaultActiveKey="pending" items={items} type="card" size="large" />
    </div>
  );
}
