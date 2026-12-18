import { Button, MarkupTable, messageBox } from "@kosme/common/components";

export default function SampleRight05() {
  const showPending = (name: string) => {
    messageBox.open({
      type: "alert",
      message: name + " 기능은 연동 전입니다.",
    });
  };

  return (
    <MarkupTable bordered fixed hoverable={false} size="small" striped={false}>
      <colgroup>
        <col width="56" />
        <col />
        <col width="60" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col" colSpan={3}>
            청구서류
          </th>
        </tr>
      </thead>
      <tbody>
        {/* 리얼탑 */}
        <tr>
          <th scope="row">1</th>
          <td>
            <strong>리얼탑</strong>
            <br />
            법인등기부등본
            <br />
            부동산등기부등본
            <br />
            인터넷등기소
          </td>
          <td>
            <Button
              size="small"
              href="https://www.iros.go.kr/"
              target="_blank"
              rel="noopener noreferrer"
            >
              링크
            </Button>
          </td>
        </tr>
        {/* 행정정보 열람 */}
        <tr>
          <th scope="row">2</th>
          <td>
            <strong>행정정보 열람</strong>
            <br />
            사업자등록증명원
            <br />
            납세증명원(국세, 지방세)
            <br />
            국민연금사업자증명원
            <br />
            행정정보열람
          </td>
          <td>
            <Button
              size="small"
              onClick={() => showPending("행정정보 열람 링크")}
            >
              링크
            </Button>
          </td>
        </tr>
        {/* 세무회계증명서비스 */}
        <tr>
          <th scope="row">3</th>
          <td>
            <strong>세무회계증명서비스</strong>
            <br />
            사업자등록증명원
            <br />
            부가세과세표준증명원
            <br />
            표준재무제표증명원
            <br />※ 최근 재무제표 제출처
          </td>
          <td>
            <Button
              size="small"
              onClick={() => showPending("세무회계증명서비스 KED")}
            >
              KED
            </Button>
            <br />
            <Button
              size="small"
              onClick={() => showPending("세무회계증명서비스 NICE")}
            >
              NICE
            </Button>
          </td>
        </tr>
        {/* 금융거래확인서 */}
        <tr>
          <th scope="row">4</th>
          <td>
            <strong>금융거래확인서</strong>
            <br />
            은행권
          </td>
          <td>
            <Button
              size="small"
              onClick={() => showPending("금융거래확인서 인쇄")}
            >
              인쇄
            </Button>
          </td>
        </tr>
      </tbody>
    </MarkupTable>
  );
}
