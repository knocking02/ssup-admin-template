import { Button } from "@kosme/common/components";
import { useApiQuery } from "@kosme/common/hooks";
import { usersApi } from "@/api/services/usersApi";
import { queryKeys } from "@/api/queryKeys";

export default function UserListPage() {
  const { data, isLoading, error, refetch } = useApiQuery({
    queryKey: queryKeys.users.list(),
    queryFn: () => usersApi.getUsersList(),
    meta: {
      skipGlobalError: true, //  default: false(글로벌 처리), true : 화면에서 직접 오류를 처리
    },
  });

  if (isLoading) return <div>조회 중...</div>;
  if (error) return <div>조회 오류: {error.message}</div>;

  return (
    <div>
      <Button onClick={() => refetch()}>다시 불러오기</Button>
      {data?.data.map((user) => (
        <div key={user.id}>
          {user.id} - {user.name} - {user.department}
        </div>
      ))}
    </div>
  );
}
