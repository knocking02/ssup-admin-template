import {
  Button,
  Flex,
  Space,
  Steps,
  Tabs,
  type StepsProps,
  type TabsProps,
} from "@kosme/common/components";
import { lazy, useState } from "react";
import styles from "./SamplePageDetail02.module.scss";

const FundApplicationTab = lazy(
  () => import("./components/FundApplicationTab"),
);

export default function SamplePageDetail02() {
  const [current, setCurrent] = useState(1);

  const onChange = (value: number) => {
    setCurrent(value);
  };

  const sharedProps: StepsProps = {
    type: "panel",
    current,
    onChange,
    items: [
      { title: "자금지원신청" },
      { title: "지원제외대상확인" },
      { title: "신용조회" },
      { title: "기업평가" },
      { title: "자금지원결정" },
    ],
  };

  const items: TabsProps["items"] = [
    {
      key: "pending",
      label: "자금지원신청",
      children: <FundApplicationTab />,
    },
    {
      key: "monitoring",
      label: "융자신청서(문서접수)",
      children: <FundApplicationTab />,
    },
  ];

  const operations = (
    <Space>
      <Button color="primary" variant="outlined">
        서류철 보기
      </Button>
      <Button color="primary" variant="outlined">
        서류철 관리
      </Button>
    </Space>
  );

  return (
    <div className="kosme-page">
      <div className={styles.stepsArea}>
        <Steps {...sharedProps} type="panel" />
      </div>
      <Flex justify="flex-end">
        <Space>
          <Button type="primary">수정 프로세스 시작</Button>
          <Button type="primary" disabled>
            자진취소
          </Button>
          <Button type="primary">이력</Button>
          <Button type="primary" disabled>
            담당자변경
          </Button>
          <Button type="primary" disabled>
            업무완료
          </Button>
          <Button type="primary" disabled>
            수정
          </Button>
        </Space>
      </Flex>
      <Tabs
        defaultActiveKey="pending"
        items={items}
        type="card"
        size="medium"
        tabBarExtraContent={operations}
      />
    </div>
  );
}
