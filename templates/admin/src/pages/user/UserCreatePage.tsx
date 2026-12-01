import { useApiMutation } from "@kosme/common/hooks";
import { usersApi } from "@/api/services/usersApi";

export default function UserCreatePage() {
  const createUser = useApiMutation({
    mutationFn: usersApi.createUser,

    meta: {
      successMessage: "사용자가 등록되었습니다.",
    },

    onSuccess: () => {
      console.log("사용자 등록 성공");
    },
  });

  const handleSave = () => {
    createUser.mutate({
      name: "홍길동",
      email: "hong@test.com",
    });
  };

  return (
    <button onClick={handleSave} disabled={createUser.isPending}>
      {createUser.isPending ? "처리 중..." : "사용자 등록"}
    </button>
  );
}
