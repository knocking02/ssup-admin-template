import { Button, Result } from "@kosme/common/components";
import { useNavigate } from "react-router";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Result
      status="404"
      title="404"
      subTitle="요청하신 페이지를 찾을 수 없습니다."
      extra={
        <Button type="primary" onClick={() => navigate("/", { replace: true })}>
          메인으로 이동
        </Button>
      }
    />
  );
}
