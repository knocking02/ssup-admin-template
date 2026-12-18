import {
  Col,
  CommonGrid,
  Image,
  Row,
  Typography,
  type CommonColDef,
} from "@kosme/common/components";
import mainBanner from "@/assets/images/main-banner.png";
import type { DataList, DataRow } from "@kosme/common";

const { Title } = Typography;

const noticeColumns: CommonColDef<DataRow>[] = [
  { field: "title", headerName: "제목", cellStyle: { textAlign: "left" } },
  { field: "department", headerName: "부서", width: 200 },
  { field: "date", headerName: "등록일", width: 200, dataType: "date" },
];

const taskColumns: CommonColDef<DataRow>[] = [
  { headerName: "업무", field: "work", flex: 3, minWidth: 150 },
  { headerName: "업체명", field: "company", flex: 2, minWidth: 120 },
  { headerName: "관리번호", field: "managementNo", flex: 2, minWidth: 120 },
  { headerName: "처리단계", field: "stage", minWidth: 100 },
  {
    headerName: "설명",
    field: "description",
    flex: 6,
    minWidth: 240,
    tooltipField: "description",
  },
  { headerName: "처리여부", field: "processed", minWidth: 100 },
  { headerName: "프로세스여부", field: "processYn", minWidth: 120 },
];

export default function Main() {
  const noticeDatas: DataList = [
    {
      id: 1,
      title: "0804테스트　0811로 수정",
      department: "정보관리실",
      date: "2022-08-11",
    },
    {
      id: 2,
      title: "220714테스트",
      department: "사회가치실",
      date: "2022-08-11",
    },
    {
      id: 3,
      title:
        "---------[알림] 통합정보시스템의 업데이트 이력을 공지하는 게시판입니다.------------",
      department: "정보관리실",
      date: "2022-08-11",
    },
    {
      id: 4,
      title:
        "---------[알림] 통합정보 메뉴 이용에 관한 각 부서별 안내사항을 공지하는 게시판입니다.------------",
      department: "정보관리실",
      date: "2022-08-11",
    },
    {
      id: 5,
      title: "0722등록테스트",
      department: "청년창업사관학교",
      date: "2022-07-22",
    },
    {
      id: 6,
      title: "시스템 정기 점검 안내 (샘플)",
      department: "정보관리실",
      date: "2022-07-20",
    },
  ];

  return (
    <Row gutter={[0, 16]}>
      <Col span={24}>
        <Image
          src={mainBanner}
          width="100%"
          preview={false}
          alt="메인 베너"
        ></Image>
      </Col>

      <Col span={24}>
        <Row>
          <Col span={24}>
            <div className="kosme-page-section-heading">
              <h2>공지사항</h2>
            </div>
          </Col>
          <Col span={24}>
            <CommonGrid
              rowData={noticeDatas}
              columnDefs={noticeColumns}
              showRowNumber={true}
              showHeader={false}
              height={200}
            ></CommonGrid>
          </Col>
        </Row>
      </Col>

      <Col span={24}>
        <Row>
          <Col span={24}>
            <div className="kosme-page-section-heading">
              <h2>처리대기</h2>
            </div>
          </Col>
          <Col span={24}>
            <CommonGrid
              rowData={[]}
              columnDefs={taskColumns}
              showRowNumber={true}
              height={100}
            ></CommonGrid>
          </Col>
        </Row>
      </Col>
    </Row>
  );
}
