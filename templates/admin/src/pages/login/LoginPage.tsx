import { Button, Form, Input } from "@kosme/common/components";

import logo from "@/assets/images/login-logo.png";
import styles from "./LoginPage.module.css";
import { useNavigate } from "react-router";
import { useAuthStore } from "@/stores/authStore";

interface LoginFormValues {
  userId: string;
  password: string;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleLogin = (values: LoginFormValues) => {
    console.log("로그인 요청:", values.userId);

    //  임시 인증 처리
    login();

    navigate("/sample", { replace: true });
  };

  return (
    <div className={styles.container}>
      {/* 로고 및 시스템 안내 */}
      <div className={styles.brand}>
        <img src={logo} alt="중진공 통합정보시스템" />

        <p>
          중진공과 유관기관이 협업하여 중소벤처기업을 지원하는 시스템입니다.
        </p>
      </div>

      {/* 로그인 영역 */}
      <div className={styles.loginBox}>
        <h1 className={styles.title}>로그인</h1>

        <Form<LoginFormValues>
          layout="vertical"
          onFinish={handleLogin}
          autoComplete="off"
          requiredMark={false}
        >
          <Form.Item
            name="userId"
            rules={[
              {
                required: true,
                message: "아이디를 입력해주세요.",
              },
            ]}
          >
            <Input placeholder="아이디" className={styles.input} />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              {
                required: true,
                message: "비밀번호를 입력해주세요.",
              },
            ]}
          >
            <Input.Password
              placeholder="비밀번호"
              visibilityToggle={false}
              className={styles.input}
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            className={styles.loginButton}
          >
            인증서로그인
          </Button>
        </Form>

        <p className={styles.notice}>
          *신규사용자는 인증서 등록 후 로그인 가능
        </p>
      </div>
    </div>
  );
}
